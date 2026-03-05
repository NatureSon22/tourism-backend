import { Router } from "express";
import jwt from "jsonwebtoken";
import fs from "fs";
import path from "path";
import { authenticate } from "../../middlewares/authenticate.js";
import { catchAsync } from "../../util/catchAsync.js";
import { comparePassword, hashPassword } from "../../util/hashing.js";
import { validateBody } from "../../util/validation.js";
import { registerSchema, loginSchema } from "../../validations/auth.schema.js";
import { v4 as uuidv4 } from "uuid";
import { loginLimiter } from "../../middlewares/rateLimit.js";


const router = Router();

const privateKey = fs.readFileSync(
  path.resolve(`${process.env.jwtAuthPrivatePath}`),
  "utf-8",
);

const signToken = (userId) => {
  return jwt.sign({ userId }, privateKey, {
    expiresIn: process.env.JWT_EXPIRES_IN || "24h",
    algorithm: "RS256",
  });
};

router.post(
  "/register",
  validateBody(registerSchema),
  catchAsync(async (req, res) => {
    const { email, password } = req.body;

    const [existing] = await req.db.query(
      "SELECT id FROM users WHERE email = ?",
      [email],
    );

    if (existing && (existing?.length > 0 || existing.id)) {
      return res.sendError(
        "Email is already registered",
        null,
        409,
        "DUPLICATE_ENTRY",
      );
    }

    // Hash the password
    const { hash, salt } = await hashPassword(password);

    const id = uuidv4();

    // Insert the new user
    const result = await req.db.query("INSERT INTO users SET ?", {
      id,
      email,
      password_hash: hash,
      salt,
      status: "ACTIVE",
    });

    const token = signToken(result.insertId);

    res.sendSuccess(
      "Registration successful",
      { user: { id: result.insertId, email }, token },
      201,
    );
  }),
);

// POST /auth/login - Log in with email and password
router.post(
  "/login",
  loginLimiter,
  validateBody(loginSchema),
  catchAsync(async (req, res) => {
    
    const { email, password } = req.body;
    
    // Find user by email
    const [rows] = await req.db.query(
      "SELECT id, email, password_hash, salt, status FROM users WHERE email = ?",
      [email],
      
    );
  
    // ✅ First check rows
    if (!rows || rows.length === 0) {
      return res.sendError(
        "Invalid email or password",
        null,
        401,
        "INVALID_CREDENTIALS",
      );
    }
    
    const user = rows;
    // Verify password
    const isMatch = await comparePassword(password, user.password_hash, user.salt);

    if (!isMatch) {
      return res.sendError(
        "Invalid email or password",
        null,
        401,
        "INVALID_CREDENTIALS",
      );
    }

    if (user.status === "SUSPENDED") {
      return res.sendError(
        "Your account has been suspended. Please contact support.",
        null,
        403,
        "ACCOUNT_SUSPENDED"
      );
    }

    if (user.status === "DELETED") {
      return res.sendError(
        "Account not found.",
        null,
        404,
        "ACCOUNT_NOT_FOUND"
      );
    }

    const token = signToken(user.id);

    res.sendSuccess("Login successful", {
      user: { id: user.id, email: user.email },
      token,
    });
  }),
);

// GET /auth/me - Get current authenticated user (protected route example)
router.get(
  "/me",
  authenticate,
  catchAsync(async (req, res) => {
    res.sendSuccess("Success", req.user);
  }),
);

router.post("",catchAsync(async (req, res) => {
  
  const conn = await req.db.beginTransaction();
  try {
    // Simulate some database operations
    await conn.query("SELECT 1");
    await conn.query("SELECT 2");
    await conn.commit(conn);
  } catch (error) {
    await req.db.rollback(conn);
    return res.sendError("Database operation failed", null, 500, "DB_ERROR");
  }
  res.sendSuccess("Auth endpoint is working");
}));

export default router;

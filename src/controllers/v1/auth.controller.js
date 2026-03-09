import { Router } from "express";
import jwt from "jsonwebtoken";
import fs, { access } from "fs";
import path from "path";
import { authenticate } from "../../middlewares/authenticate.js";
import { catchAsync } from "../../util/catchAsync.js";
import { comparePassword, hashPassword } from "../../util/hashing.js";
import { validateBody } from "../../util/validation.js";
import { registerSchema, loginSchema } from "../../validations/auth.schema.js";
import { v4 as uuidv4 } from "uuid";
import { sendResetEmail } from "../../util/email.js";
import { loginLimiter } from "../../middlewares/rateLimit.js";
import { ref } from "process";


const router = Router();

const privateKey = fs.readFileSync(
  path.resolve(`${process.env.jwtAuthPrivatePath}`),
  "utf-8",
);

const publicKey = fs.readFileSync(
  path.resolve(`${process.env.jwtAuthPublicPath}`),
  "utf-8",
);

const signAccessToken = (userId) => {
  return jwt.sign({ userId }, privateKey, {
    expiresIn: process.env.JWT_EXPIRES_IN || "24h",
    algorithm: "RS256",
  });
};

const signRefreshToken = (userId) => {
  return jwt.sign({ userId }, privateKey, {
    expiresIn: "7d",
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

    const accessToken = signAccessToken(id);
    const refreshToken = signRefreshToken(id);

    res.sendSuccess(
      "Registration successful",
      { user: { id: result.insertId, email }, accessToken, refreshToken },
      201,
    );
  }),
);

// POST /auth/login - Log in with email and password
router.post(
  "/login",
  // loginLimiter,
  validateBody(loginSchema),
  catchAsync(async (req, res) => {
    
    const { email, password, rememberMe } = req.body;

    const [rows] = await req.db.query(
      "SELECT id, email, password_hash, salt, status FROM users WHERE email = ?",
      [email],
      
    );
    
    if (!rows || rows.length === 0) {
      return res.sendError(
        "No user was found",
        null,
        401,
        "INVALID_CREDENTIALS",
      );
    }
    
    const user = rows;
    const isMatch = await comparePassword(password, user.password_hash, user.salt);

    if (!isMatch) {
      return res.sendError(
        "Invalid password",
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
        "Account was deleted.",
        null,
        404,
        "ACCOUNT_NOT_FOUND"
      );
    }

    const accessTokenExpiry = rememberMe
      ? process.env.JWT_REMEMBER_ME_EXPIRES_IN || "7d"  // longer expiry for "remember me"
      : process.env.JWT_EXPIRES_IN || "24h"; 

    console.log(`RememberMe: ${rememberMe} → Access token expiry: ${accessTokenExpiry}`);

    const accessToken = jwt.sign({ userId: user.id }, privateKey, { expiresIn: accessTokenExpiry, algorithm: "RS256" });
    const refreshToken = signRefreshToken(user.id);

    res.sendSuccess("Login successful", {
      user: { id: user.id, email: user.email },
      accessToken,
      refreshToken,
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

// refresh token route
router.post(
  "/refresh",
  catchAsync(async (req, res) => {
    const { refreshToken } = req.body;

    if (!refreshToken) {
      return res.sendError("Refresh token is required", null, 400, "NO_REFRESH_TOKEN");
    }

    try {
      
      const decoded = jwt.verify(refreshToken, publicKey, { algorithms: ["RS256"] });

      const userId = decoded.userId;

      const [rows] = await req.db.query(
        "SELECT id, email, status FROM users WHERE id = ?",
        [userId]
      );

      if (!rows || rows.length === 0) {
        return res.sendError("User not found", null, 404, "USER_NOT_FOUND");
      }

      const user = rows;

      if (user.status !== "ACTIVE") {
        return res.sendError("User is not active", null, 403, "USER_INACTIVE");
      }

      // Generate new tokens
      const newAccessToken = signAccessToken(user.Id);
      const refreshToken = signRefreshToken(user.id);

      res.sendSuccess("Tokens refreshed successfully", {
        newAccessToken,
        refreshToken,
      });

    } catch (err) {
      console.error(err);
      return res.sendError("Invalid or expired refresh token", null, 401, "INVALID_REFRESH_TOKEN");
    }
  })
);

router.post(
  "/forget-password",
  catchAsync(async (req, res) => {
    const { email } = req.body;

    if (!email) {
      return res.sendError("Email is required", null, 400, "BAD_REQUEST");
    }

    const [rows] = await req.db.query(
      "SELECT id, email, status FROM users WHERE email = ?",
      [email]
    );

    if (rows && rows.length > 0) {
      const user = rows[0];

      if (user.status === "ACTIVE") {
        const resetToken = jwt.sign(
          { userId: user.id, purpose: "PASSWORD_RESET" },
          privateKey,
          { expiresIn: "15m", algorithm: "RS256" }
        );

        // OPTIONAL BUT RECOMMENDED: Save this token or its hash to the database 
        // to invalidate it after use or verify it later.
        // await req.db.query("UPDATE users SET reset_token = ? WHERE id = ?", [resetToken, user.id]);

        // TODO: Integrate your email service here (e.g., Nodemailer, SendGrid, AWS SES)
        // const resetLink = `https://yourfrontend.com/reset-password?token=${resetToken}`;
        // await emailService.sendPasswordReset(user.email, resetLink);
        
        console.log(`[Dev] Password reset token for ${user.email}: ${resetToken}`);
      }
    }

    // Always return a generic success message to prevent email enumeration
    res.sendSuccess(
      "If an account with that email exists, a password reset link has been sent.",
      null,
      200
    );
  })
);

export default router;

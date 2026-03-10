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

    const refreshToken = signRefreshToken(id);
    // Insert the new user
    const result = await req.db.query("INSERT INTO users SET ?", {
      id,
      email,
      password_hash: hash,
      salt,
      refresh_token: refreshToken,
      status: "ACTIVE",
    });

    const accessToken = signAccessToken(id);

    res.sendSuccess(
      "Registration successful",
      { user: { id: result.insertId, email }, accessToken, refreshToken },
      201,
    );
  }),
);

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

    // 1. Find user by email
    const [rows] = await req.db.query(
      "SELECT id, email, status FROM users WHERE email = ?",
      [email]
    );
    console.log(rows);

    // Only process if user exists and is active
    if (rows) {
      const user = rows;
      console.log("user");

      if (user.status === "ACTIVE") {
        // 2. Generate a short-lived reset token (15 minutes)
        const resetToken = jwt.sign(
          { userId: user.id, purpose: "PASSWORD_RESET" },
          privateKey,
          { expiresIn: "15m", algorithm: "RS256" }
        );

        // 3. Store the token in the DB
        await req.db.query(
          "UPDATE users SET reset_token = ? WHERE id = ?",
          [resetToken, user.id]
        );

        // 4. Construct the frontend reset link and send email
        const resetLink = `${process.env.FRONTEND_URL}/api/v1/auth/reset-password?token=${resetToken}`;
        
        try {
          await sendResetEmail(user.email, resetLink);  
          console.log(user.email);
          console.log(`[Dev] Password reset email sent to ${user.email}`);
        } catch (emailErr) {
          console.error("Failed to send reset email:", emailErr);
        }
      }
    }

    // 5. Always return a generic success message to prevent email enumeration (security best practice)
    res.sendSuccess(
      "If an account with that email exists, a password reset link has been sent.",
      null,
      200
    );
  })
);

router.post(
  "/reset-password",
  catchAsync(async (req, res) => {
    const { token, newPassword } = req.body;

    if (!token || !newPassword) {
      return res.sendError("Token and new password are required", null, 400);
    }

    try {
      const decoded = jwt.verify(token, publicKey, { algorithms: ["RS256"] });

      const [rows] = await req.db.query(
        "SELECT id, reset_token FROM users WHERE id = ?",
        [decoded.userId]
      );

      const user = rows;
      if (!user || user.reset_token !== token) {
        return res.sendError("Invalid or expired reset token", null, 401);
      }

      const { hash, salt } = await hashPassword(newPassword);

      await req.db.query(
        "UPDATE users SET password_hash = ?, salt = ?, reset_token = NULL WHERE id = ?",
        [hash, salt, user.id]
      );

      res.sendSuccess("Password has been reset successfully. You can now log in.");
    } catch (err) {
      return res.sendError("Invalid or expired token", null, 401);
    }
  })
);

export default router;

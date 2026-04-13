import { Router } from "express";
import jwt from "jsonwebtoken";
import { authenticate } from "../../middlewares/authenticate.js";
import { catchAsync } from "../../util/catchAsync.js";
import { comparePassword, hashPassword } from "../../util/hashing.js";
import { validateBody } from "../../util/validation.js";
import {
  registerSchema,
  loginSchema,
  forgetPasswordSchema,
  resetPasswordSchema,
  refreshSchema,
} from "../../validations/auth.schema.js";
import { v4 as uuidv4 } from "uuid";
import { sendResetEmail } from "../../util/email.js";
import {
  signAccessToken,
  signRefreshToken,
} from "../../middlewares/generateToken.js";
import { privateKey, publicKey } from "../../middlewares/keys.middleware.js";
import { loginLimiter } from "../../middlewares/rateLimit.js";
import { ref } from "process";
import { uuid } from "zod";

const router = Router();

router.post(
  "/register",
  validateBody(registerSchema),
  catchAsync(async (req, res) => {
    const { email, password, firstName, lastName, userName } = req.body;

    const existing = await req.db.query(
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

    const { hash, salt } = await hashPassword(password);
    const id = uuidv4();
    const profileId = uuidv4();
    const refreshToken = signRefreshToken(id);
    const connection = await req.db.beginTransaction();

    try {
      await connection.query("INSERT INTO users SET ?", {
        id,
        email,
        password_hash: hash,
        salt,
        refresh_token: refreshToken,
        status: "ACTIVE",
      });

      await connection.query("INSERT INTO consumer_profile SET ?", {
        id: profileId,
        user_id: id,
        first_name: firstName,
        last_name: lastName,
        username: userName,
        profile_picture_url: null,
      });

      await req.db.commit(connection);

      const accessToken = signAccessToken(id);

      res.sendSuccess(
        "Registration successful",
        {
          user: {
            id,
            email,
            firstName,
            lastName,
            userName,
            profilePictureUrl: null,
          },
          accessToken,
          refreshToken,
        },
        201,
      );
    } catch (error) {
      await req.db.rollback(connection);
      console.error("Registration Transaction Error:", error);
      return res.sendError(
        "Failed to register user",
        error,
        500,
        "REGISTRATION_FAILED",
      );
    }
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
      email,
    );
    // console.log(rows);
    if (!rows || rows.length === 0) {
      return res.sendError(
        "No user was found",
        null,
        401,
        "INVALID_CREDENTIALS",
      );
    }

    const user = rows;
    const isMatch = await comparePassword(
      password,
      user.password_hash,
      user.salt,
    );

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
        "ACCOUNT_SUSPENDED",
      );
    }

    if (user.status === "DELETED") {
      return res.sendError(
        "Account was deleted.",
        null,
        404,
        "ACCOUNT_NOT_FOUND",
      );
    }

    const accessTokenExpiry = rememberMe ? "1d" : "1h";

    // console.log(`RememberMe: ${rememberMe} Access token expiry: ${accessTokenExpiry}`);

    const accessToken = jwt.sign({ userId: user.id }, privateKey, {
      expiresIn: accessTokenExpiry,
      algorithm: "RS256",
    });
    const refreshToken = signRefreshToken(user.id);

    console.log(refreshToken);
    await req.db.query("UPDATE users SET refresh_token = ? WHERE id = ?", [
      refreshToken,
      user.id,
    ]);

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

router.post(
  "",
  catchAsync(async (req, res) => {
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
  }),
);

// refresh token route
router.post(
  "/refresh",
  validateBody(refreshSchema),
  catchAsync(async (req, res) => {
    const { refreshToken } = req.body;

    // console.log(refreshToken);
    try {
      const decoded = jwt.verify(refreshToken, publicKey, {
        algorithms: ["RS256"],
      });

      const userId = decoded.userId;

      const [rows] = await req.db.query(
        "SELECT id, email, refresh_token, status FROM users WHERE id = ?",
        [userId],
      );

      if (!rows || rows.length === 0) {
        return res.sendError("User not found", null, 404, "USER_NOT_FOUND");
      }

      const user = rows;

      if (user.refresh_token !== refreshToken) {
        return res.sendError("Invalid session", null, 401, "TOKEN_MISMATCH");
      }

      if (user.status !== "ACTIVE") {
        return res.sendError("User is not active", null, 403, "USER_INACTIVE");
      }

      const newAccessToken = signAccessToken(user.id);
      const newRefreshToken = signRefreshToken(user.id);

      console.log(newAccessToken);

      await req.db.query("UPDATE users SET refresh_token = ? WHERE id = ?", [
        newRefreshToken,
        user.id,
      ]);

      res.sendSuccess("Tokens refreshed successfully", {
        accessToken: newAccessToken,
        refreshToken: newRefreshToken,
      });
    } catch (err) {
      console.error(err);
      return res.sendError(
        "Invalid or expired refresh token",
        null,
        401,
        "INVALID_REFRESH_TOKEN",
      );
    }
  }),
);

router.post(
  "/forget-password",
  validateBody(forgetPasswordSchema),
  catchAsync(async (req, res) => {
    const { email } = req.body;

    const user = await req.db.query(
      "SELECT id, email, status FROM users WHERE email = ?",
      [email],
    );

    if (user && user.id && user.status === "ACTIVE") {
      const resetToken = jwt.sign(
        { userId: user.id, purpose: "PASSWORD_RESET" },
        privateKey,
        { expiresIn: "15m", algorithm: "RS256" },
      );

      await req.db.query("UPDATE users SET reset_token = ? WHERE id = ?", [
        resetToken,
        user.id,
      ]);

      const resetLink = `${process.env.FRONTEND_URL}/api/v1/auth/reset-password?token=${resetToken}`;

      try {
        await sendResetEmail(user.email, resetLink);
        console.log(`[Dev] Password reset email sent to ${user.email}`);
      } catch (emailErr) {
        console.error("Failed to send reset email:", emailErr);
      }
    }
    res.sendSuccess(
      "If an account with that email exists, a password reset link has been sent.",
      null,
      200,
    );
  }),
);

router.post(
  "/reset-password",
  validateBody(resetPasswordSchema),
  catchAsync(async (req, res) => {
    const { token, newPassword } = req.body;

    if (!token || !newPassword) {
      return res.sendError("Token and new password are required", null, 400);
    }

    try {
      const decoded = jwt.verify(token, publicKey, { algorithms: ["RS256"] });

      const rows = await req.db.query(
        "SELECT id, reset_token FROM users WHERE id = ?",
        [decoded.userId],
      );

      const user = rows;
      if (!user || user.reset_token !== token) {
        return res.sendError("Invalid or expired reset token", null, 401);
      }

      const { hash, salt } = await hashPassword(newPassword);

      await req.db.query(
        "UPDATE users SET password_hash = ?, salt = ?, reset_token = NULL WHERE id = ?",
        [hash, salt, user.id],
      );

      res.sendSuccess(
        "Password has been reset successfully. You can now log in.",
      );
    } catch (err) {
      return res.sendError("Invalid or expired token", null, 401);
    }
  }),
);

export default router;

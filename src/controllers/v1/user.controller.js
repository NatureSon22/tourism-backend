/**
 * USER CONTROLLER (Flat Controller Approach)
 * ===========================================
 * Routes and handlers are defined together in one file.
 * Each route is mapped directly to its handler — no separate route file needed.
 */

import { Router } from "express";
import { catchAsync } from "../../util/catchAsync.js";

const router = Router();

// GET /users - Get all users
router.get(
  "/",
  catchAsync(async (req, res) => {
    const [rows] = await req.db.query(
      "SELECT id, name, email, status, created_at FROM users",
    );

    res.sendSuccess("Success", rows);
  }),
);

// GET /users/:id - Get a single user by ID
router.get(
  "/:id",
  catchAsync(async (req, res) => {
    const { id } = req.params;
    const rows = await req.db.query(
      "SELECT id, name, email, status, created_at FROM users WHERE id = ?",
      [id],
    );

    if (rows.length === 0) {
      return res.sendError("User not found", 404);
    }

    res.sendSuccess("Success", rows[0]);
  }),
);

// POST /users - Create a new user
router.post(
  "/",
  catchAsync(async (req, res) => {
    const { name, email, status } = req.body;
    const obj = {
      name,
      email,
      status: status || "active",
    };
    const [result] = await req.db.query(
      `
      INSERT INTO users SET ?
    `,
      obj,
    );

    res.sendSuccess(
      "User created successfully",
      { id: result.insertId, name, email, status: status || "active" },
      201,
    );
  }),
);

// POST /users/register - Create user with transaction
router.post(
  "/register",
  catchAsync(async (req, res) => {
    const connection = await req.db.beginTransaction();

    try {
      const { name, email } = req.body;

      const [insertResult] = await connection.query(
        `
      INSERT INTO users SET ?
    `,
        {
          name,
          email,
          status: "pending",
        },
      );
      const newUserId = insertResult.insertId;

      const updateSql = `
      UPDATE users
      SET status = 'verified'
      WHERE id = ?
    `;
      await connection.query(updateSql, [newUserId]);

      await req.db.commit(connection);

      res.sendSuccess(
        "User created and verified successfully",
        { id: newUserId, name, email, status: "verified" },
        201,
      );
    } catch (error) {
      await req.db.rollback(connection);
      next(error);
    }
  }),
);

// PUT /users/:id - Update a user
router.put(
  "/:id",
  catchAsync(async (req, res) => {
    const { id } = req.params;
    const { name, email, status } = req.body;

    const result = await req.db.query(
      `
      UPDATE users
      SET ?
      WHERE id = ?
    `,
      [
        {
          name,
          email,
          status,
        },
        id,
      ],
    );

    if (result.affectedRows === 0) {
      return res.sendError("User not found", 404);
    }

    res.sendSuccess("User updated successfully");
  }),
);

// DELETE /users/:id - Delete a user
router.delete(
  "/:id",
  catchAsync(async (req, res) => {
    const { id } = req.params;
    const [result] = await req.db.query("DELETE FROM users WHERE id = ?", [id]);

    if (result.affectedRows === 0) {
      return res.sendError("User not found", 404);
    }

    res.sendSuccess("User deleted successfully");
  }),
);

export default router;

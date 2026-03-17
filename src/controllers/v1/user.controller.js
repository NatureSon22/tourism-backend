/**
 * USER CONTROLLER (Flat Controller Approach)
 * ===========================================
 * Routes and handlers are defined together in one file.
 * Each route is mapped directly to its handler — no separate route file needed.
 */

import { Router } from "express";
import { catchAsync } from "../../util/catchAsync.js";
import { comparePassword, hashPassword } from "../../util/hashing.js";
import { getCategories } from "../../routes/v1/categories.js";
import { getListings } from "../../routes/v1/listings.js";
import { v4 as uuidv4 } from "uuid";
import { validateBody, validateQuery } from "../../util/validation.js";
import { createUserSchema, updateUserSchema, getUsersQuerySchema } from "../../validations/user.schema.js";

const router = Router();

router.get("/categories", getCategories);
router.get("/listings", getListings);

// GET /users - Get all users
router.get(
  "/",
  validateQuery(getUsersQuerySchema),
  catchAsync(async (req, res) => {
    const [rows] = await req.db.query(
      "SELECT id, email, status, created_at FROM users",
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
      "SELECT id, email, status, created_at FROM users WHERE id = ?",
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
  validateBody(createUserSchema),
  catchAsync(async (req, res) => {
    const { email, status, password } = req.body;

    const { hash, salt } = await hashPassword(password);

    const id = uuidv4();

    const obj = {
      id,
      email,
      status: status,
      password_hash: hash,
      salt,
    };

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

    const result = await req.db.query(
      `
      INSERT INTO users SET ?
    `,
      obj,
    );

    res.sendSuccess(
      "User created successfully",
      { id: result.insertId, email, status: status},
      201,
    );
  }),
);

// POST /users/register - Create user with transaction
router.post(
  "/register",
  catchAsync(async (req, res, next) => {
    const connection = await req.db.beginTransaction();

    try {
      const { email, password } = req.body;

      const { hash, salt } = await hashPassword(password);

      const id = uuidv4();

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

      const [insertResult] = await connection.query(
        `
      INSERT INTO users SET ?
    `,
        {
          id,
          email,
          status: "PENDING",
          password_hash: hash,
          salt
        },
      );
      const newUserId = id;

      const updateSql = `
      UPDATE users
      SET status = 'ACTIVE'
      WHERE id = ?
    `;  
      await connection.query(updateSql, [newUserId]);

      await req.db.commit(connection);

      res.sendSuccess(
        "User created and verified successfully",
        { id: newUserId, email, status: "ACTIVE" },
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
  validateBody(updateUserSchema),
  catchAsync(async (req, res) => {
    const { id } = req.params;
    const { email, status } = req.body;

    const updateData = {};
    if (email !== undefined) updateData.email = email;
    if (status !== undefined) updateData.status = status;

    if (Object.keys(updateData).length === 0) {
      return res.sendError("No fields provided to update", 400);
    }

    const result = await req.db.query(
      `
      UPDATE users
      SET ?
      WHERE id = ?
    `,
      [updateData, id],
    );

    if (result.affectedRows === 0) {
      return res.sendError("User not found", 404);
    }

    res.sendSuccess("User updated successfully", { id, email, status });
  }),
);

// DELETE /users/:id - Delete a user
router.delete(
  "/:id",
  catchAsync(async (req, res) => {
    const { id } = req.params;
    const result = await req.db.query("DELETE FROM users WHERE id = ?", [id]);

    if (result.affectedRows === 0) {
      return res.sendError("User not found", 404);
    }

    res.sendSuccess("User deleted successfully" , {id});
  }),
);

export default router;

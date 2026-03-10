import { Router } from "express";
import { authenticate } from "../../middlewares/authenticate.js";
import { catchAsync } from "../../util/catchAsync.js";

const router = Router();

// GET /consumer/profile
router.get(
  "/profile",
  catchAsync(async (req, res) => {

    const userId = req.user.id;

    const [rows] = await req.db.query(
      `SELECT id, name, firstName, created_at
       FROM users
       WHERE id = ?`,
      [userId]
    );

    if (!rows || rows.length === 0) {
      return res.sendError("User not found", null, 404, "USER_NOT_FOUND");
    }

    res.sendSuccess("Profile retrieved successfully", rows[0]);
  })
);


// PUT /consumer/profile
router.put(
  "/profile",
  catchAsync(async (req, res) => {

    const userId = req.user.id;
    const { name, phone } = req.body;

    await req.db.query(
      `UPDATE users
       SET name = ?, phone = ?
       WHERE id = ?`,
      [name, phone, userId]
    );

    const [updated] = await req.db.query(
      `SELECT id, name, email, phone
       FROM users
       WHERE id = ?`,
      [userId]
    );

    res.sendSuccess("Profile updated successfully", updated[0]);
  })
);

export default router;
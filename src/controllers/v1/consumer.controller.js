import { Router } from "express";
import { authenticate } from "../../middlewares/authenticate.js";
//import { get } from "../../routes/v1/categories.js";
import { getListings } from "../../routes/v1/listings.js";
import { catchAsync } from "../../util/catchAsync.js";
import { verifyToken } from "../../middlewares/verifyToken.js";
import { getModules } from "../../routes/v1/modules.js";
import { validateQuery } from "../../util/validation.js";
import { getListingsSchema } from "../../validations/consumer.schema.js";

const router = Router();

router.get("/listings", validateQuery(getListingsSchema), getListings);

router.get(
  "/me",
  verifyToken, 
  catchAsync(async (req, res) => {
    const userId = req.user.userId;

    const rows = await req.db.query(
      `SELECT u.id, u.email, cp.first_name, cp.last_name 
       FROM users u 
       LEFT JOIN consumer_profile cp ON u.id = cp.user_id 
       WHERE u.id = ?`,
      [userId]
    );

    if (rows.length === 0) {
      return res.sendError("User profile not found", 404);
    }

    res.sendSuccess("Profile retrieved", rows);
  })
);

export default router;
import { Router } from "express";
import { authenticate } from "../../middlewares/authenticate.js";
import { catchAsync } from "../../util/catchAsync.js";

const router = Router();

router.get(
  "/listings",
  catchAsync(async (req, res) => {
    // 1. Get filters from query string (e.g., ?category=beach&minPrice=100)
    const { category, city, minPrice, maxPrice, search, sortBy } = req.query;

    // 2. Base Query
    let query = "SELECT * FROM listings WHERE status = 'ACTIVE'";
    const queryParams = [];

    // 3. Dynamic Filtering Logic
    if (category) {
      query += " AND category = ?";
      queryParams.push(category);
    }

    if (city) {
      query += " AND city = ?";
      queryParams.push(city);
    }

    if (minPrice) {
      query += " AND price >= ?";
      queryParams.push(Number(minPrice));
    }

    if (maxPrice) {
      query += " AND price <= ?";
      queryParams.push(Number(maxPrice));
    }

    if (search) {
      query += " AND (title LIKE ? OR description LIKE ?)";
      const searchTerm = `%${search}%`;
      queryParams.push(searchTerm, searchTerm);
    }

    // 4. Sorting Logic
    if (sortBy === "price_low") {
      query += " ORDER BY price ASC";
    } else if (sortBy === "price_high") {
      query += " ORDER BY price DESC";
    } else {
      query += " ORDER BY created_at DESC"; // Default to newest
    }

    // 5. Execute Query
    const listings = await req.db.query(query, queryParams);

    // 6. Response (Returns empty array if no results found)
    res.sendSuccess("Listings retrieved successfully", listings || []);
  })
);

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
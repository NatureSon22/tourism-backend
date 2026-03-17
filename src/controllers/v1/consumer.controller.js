import { Router } from "express";
import { authenticate } from "../../middlewares/authenticate.js";
import { getCategories } from "../../routes/v1/categories.js";
import { getListings } from "../../routes/v1/listings.js";
import { catchAsync } from "../../util/catchAsync.js";

const router = Router();

router.get(
  "/homepage",
  catchAsync(async (req, res) => {

    const categories = await req.db.query(
      "SELECT id, name, category_type, description FROM categories WHERE is_active = true ORDER BY name ASC"
    );

    const listingsRaw = await req.db.query(`
      SELECT 
        l.*, 
        GROUP_CONCAT(c.name) AS category_names,
        GROUP_CONCAT(c.category_type) AS category_types
      FROM listings l
      LEFT JOIN listing_categories lc ON l.id = lc.listing_id
      LEFT JOIN categories c ON lc.category_id = c.id
      GROUP BY l.id
      ORDER BY l.created_at DESC
    `);

    const listings = (listingsRaw || []).map(item => ({
      ...item,
      category_names: item.category_names ? item.category_names.split(',') : [],
      category_types: item.category_types ? item.category_types.split(',') : []
    }));

    res.sendSuccess("Listings retrieved successfully", {
      categories: categories || [],
      listings: listings
    });
  })
);

router.get("/categories", getCategories);

router.get("/listings", getListings);


export default router;
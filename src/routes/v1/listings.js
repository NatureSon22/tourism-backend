import { catchAsync } from "../../util/catchAsync.js";

export const getListings = catchAsync(async (req, res) => {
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
    listings: listings
  });
});
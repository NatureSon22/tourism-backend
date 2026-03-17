import { catchAsync } from "../../util/catchAsync.js";

export const getCategories = catchAsync(async (req, res) => {
  const categories = await req.db.query(
    "SELECT id, name, category_type, description FROM categories WHERE is_active = true ORDER BY name ASC"
  );

  res.sendSuccess("Categories retrieved successfully", {
    categories: categories || []
  });
});
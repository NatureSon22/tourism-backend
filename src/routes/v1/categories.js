import { catchAsync } from "../../util/catchAsync.js";
import { v4 as uuidv4 } from "uuid";


export const getTableCategories = catchAsync(async (req, res) => {
  const { module_id } = req.query;
  let categories;
  if (module_id) {
   categories = await req.db.query(
    "SELECT * FROM categories WHERE module_id = ? ORDER BY created_at ASC",
    [module_id]
  );}
  else {
    categories = await req.db.query(
      "SELECT * FROM categories ORDER BY created_at ASC"
    );
  }
  res.sendSuccess("Categories retrieved successfully", {
    categories: categories || []
  });
});




//LFCategoryCRUD
export const createCategory = catchAsync(async (req, res) => {
  const { module_id, category_type, name, description, is_active } = req.body;
  const id = uuidv4();

  const categoryData = {
    id,
    module_id,
    category_type,
    name,
    description,
    is_active: is_active !== undefined ? is_active : true,
  };

  await req.db.query("INSERT INTO categories SET ?", categoryData);

  res.sendSuccess("Category created successfully", categoryData, 201);
});

export const updateCategory = catchAsync(async (req, res) => {
  const { id } = req.params;
  const { module_id, category_type, name, description, is_active } = req.body;

  const updateData = {};
  if (module_id !== undefined) updateData.module_id = module_id;
  if (category_type !== undefined) updateData.category_type = category_type;
  if (name !== undefined) updateData.name = name;
  if (description !== undefined) updateData.description = description;
  if (is_active !== undefined) updateData.is_active = is_active;

  if (Object.keys(updateData).length === 0) {
    return res.sendError("No fields provided to update", 400);
  }

  const result = await req.db.query(
    "UPDATE categories SET ? WHERE id = ?",
    [updateData, id]
  );

  if (result.affectedRows === 0) {
    return res.sendError("Category not found", 404);
  }
  res.sendSuccess("Category updated successfully", { id, ...updateData });
});

export const deleteCategory = catchAsync(async (req, res) => {
  const { id } = req.params;
  const result = await req.db.query("DELETE FROM categories WHERE id = ?", [id]);
  if (result.affectedRows === 0) {
    return res.sendError("Category not found", 404);
  }
  res.sendSuccess("Category deleted successfully", { id });
});

export const viewCategory = catchAsync(async (req, res) => {
  const { id } = req.params;
  const [rows] = await req.db.query("SELECT * FROM categories WHERE id = ?", [id]);
  if (!rows || rows.length === 0) {
    return res.sendError("Category not found", 404);
  }
  res.sendSuccess("Category retrieved successfully", { category: rows[0] });
});
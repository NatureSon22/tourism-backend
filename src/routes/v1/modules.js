import { catchAsync } from "../../util/catchAsync.js";

export const getModules = catchAsync(async (req, res) => {
  const [modules] = await req.db.query(`
    SELECT 
      id, 
      name, 
      description 
    FROM modules 
    WHERE is_active = true 
    ORDER BY name ASC
  `);

  res.sendSuccess("Modules retrieved successfully", { modules });
});
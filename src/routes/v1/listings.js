import { catchAsync } from "../../util/catchAsync.js";
import { getListingsSchema } from "../../validations/consumer.schema.js";

export const getListings = catchAsync(async (req, res) => {
  const validatedQuery = getListingsSchema.parse(req.query);
  const { type, subtypes, amenities, search, page, lat, lng, radius } =
    validatedQuery;
  const limit = 5;
  const offset = (page - 1) * limit;

  console.log(type, subtypes, amenities, search, page, lat, lng, radius);

  let distanceField = "";
  let orderBy = "l.created_at DESC";
  const queryParams = [];
  const whereConditions = [];
  const havingConditions = [];

  if (lat && lng) {
    distanceField = `, (
      6371 * acos(
        cos(radians(?)) * cos(radians(l.latitude)) * cos(radians(l.longitude) - radians(?)) + 
        sin(radians(?)) * sin(radians(l.latitude))
      )
    ) AS distance`;

    queryParams.push(lat, lng, lat);
    orderBy = "distance ASC";
  }

  let sqlQuery = `
    SELECT 
      l.*${lat && lng ? distanceField : ""}
      , GROUP_CONCAT(DISTINCT c.name) AS category_names,
      GROUP_CONCAT(DISTINCT c.category_type) AS category_types
    FROM listings l
    LEFT JOIN listing_categories lc ON l.id = lc.listing_id
    LEFT JOIN categories c ON lc.category_id = c.id
  `;

  if (search) {
    whereConditions.push(`(l.title LIKE ? OR l.description LIKE ?)`);
    const searchVal = `%${search.trim()}%`;
    queryParams.push(searchVal, searchVal);
  }

  if (whereConditions.length > 0) {
    sqlQuery += ` WHERE ` + whereConditions.join(" AND ");
  }

  sqlQuery += ` GROUP BY l.id`;

  if (lat && lng) {
    havingConditions.push(`distance <= ?`);
    queryParams.push(radius);
  }
  if (type) {
    havingConditions.push(
      `SUM(CASE WHEN LOWER(c.category_type) = 'primary' AND LOWER(c.name) = LOWER(?) THEN 1 ELSE 0 END) > 0`,
    );
    queryParams.push(type.trim());
  }
  if (subtypes) {
    const values = subtypes.split(",").map((v) => v.trim());
    const placeholders = values.map(() => "LOWER(?)").join(", ");

    havingConditions.push(
      `SUM(CASE WHEN LOWER(c.category_type) = 'secondary' AND LOWER(c.name) IN (${placeholders}) THEN 1 ELSE 0 END) > 0`,
    );
    queryParams.push(...values);
  }
  if (amenities) {
    const values = amenities.split(",").map((v) => v.trim());
    const placeholders = values.map(() => "LOWER(?)").join(", ");

    havingConditions.push(
      `SUM(CASE WHEN LOWER(c.category_type) = 'amenity' AND LOWER(c.name) IN (${placeholders}) THEN 1 ELSE 0 END) = ?`,
    );
    queryParams.push(...values, values.length);
  }
  if (havingConditions.length > 0) {
    sqlQuery += ` HAVING ` + havingConditions.join(" AND ");
  }

  sqlQuery += ` ORDER BY ${orderBy} LIMIT ? OFFSET ?`;
  queryParams.push(parseInt(limit, 10), parseInt(offset, 10));

  const listingsRaw = await req.db.query(sqlQuery, queryParams);

  const listings = listingsRaw.map((item) => ({
    ...item,
    distance: item.distance
      ? parseFloat(Number(item.distance).toFixed(2))
      : null,
    category_names: item.category_names ? item.category_names.split(",") : [],
    category_types: item.category_types ? item.category_types.split(",") : [],
  }));

  if (listings.length === 0) {
    return res.sendSuccess("No listing was found", { listings: [] });
  }

  res.sendSuccess("Listings retrieved successfully", {
    listings,
    pagination: {
      currentPage: Number(page),
      limit: limit,
      count: listings.length,
    },
  });
});

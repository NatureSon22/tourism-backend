import { Router } from "express";
import { authenticate } from "../../../middlewares/authenticate.js";
//import { get } from "../../routes/v1/categories.js";
import { catchAsync } from "../../../util/catchAsync.js";
import { verifyToken } from "../../../middlewares/verifyToken.js";
import {
  validateFile,
  validateQuery,
  validateParams,
} from "../../../util/validation.js";
import {
  getListingsSchema,
  getListingDetailsSchema,
  profilePictureSchema,
} from "../../../validations/consumer.schema.js";
import { upload } from "../../../util/file/uploads.js";
import { fileIntegrityMiddleware } from "../../../util/file/fileIntegrity.js";
import { compressImage } from "../../../util/file/image-compress.js";
import { handleUploadError } from "../../../util/file/unlink.js";
import { IMAGE_TYPES } from "../../../util/constants.js";
import { v4 as uuidv4 } from "uuid";
import { setMediaContext } from "../../../middlewares/mediaContext.js";

/**
 * @typedef {Object} ListingCategoryItem
 * @property {string} id
 * @property {string} name
 * @property {string} type
 */

/**
 * @typedef {Object} ListingMediaItem
 * @property {string} id
 * @property {string} src
 * @property {string} alt
 * @property {string} type
 */

/**
 * @typedef {Object} ListingAddressItem
 * @property {string|null} id
 * @property {number|null} lat
 * @property {number|null} lng
 * @property {string} formatted
 * @property {string} region
 * @property {string} regionCode
 * @property {string} province
 * @property {string} provinceCode
 * @property {string} city
 * @property {string} cityCode
 * @property {string} barangay
 * @property {string} street
 * @property {string} postalCode
 * @property {boolean} isPrimary
 * @property {string|null} createdAt
 * @property {string|null} updatedAt
 */

/**
 * @typedef {Object} ListingListItem
 * @property {string} id
 * @property {string} title
 * @property {string|null} thumbnail
 * @property {number|null} base_price
 * @property {string|null} status
 * @property {string|null} highlights
 * @property {string|null} email
 * @property {string|null} module_id
 * @property {string|null} main_category_id
 * @property {string[]} category_names
 * @property {string[]} category_types
 * @property {ListingCategoryItem[]} categories
 * @property {ListingMediaItem[]} media
 * @property {ListingAddressItem[]} addresses
 * @property {number|null} distance
 * @property {string|null} created_at
 * @property {string|null} updated_at
 */

const router = Router();

router.get(
  "/listings",
  validateQuery(getListingsSchema),
  catchAsync(async (req, res) => {
    const validatedQuery = getListingsSchema.parse(req.query);
    const {
      type,
      subtypes,
      amenities,
      search,
      page,
      lat,
      lng,
      radius,
      moduleId,
    } = validatedQuery;
    const limit = 5;
    const offset = (page - 1) * limit;

    console.log(
      type,
      subtypes,
      amenities,
      search,
      page,
      lat,
      lng,
      radius,
      moduleId,
    );

    let distanceField = "";
    let orderBy = "l.created_at DESC";
    const queryParams = [];
    const whereConditions = [];
    const havingConditions = [];

    if (lat && lng) {
      distanceField = `, (
      6371 * acos(
        cos(radians(?)) * cos(radians(a.lat)) * cos(radians(a.lng) - radians(?)) + 
        sin(radians(?)) * sin(radians(a.lat))
      )
    ) AS distance`;
      -queryParams.push(lat, lng, lat);
      orderBy = "distance ASC";
    }

    let sqlQuery = `
    SELECT 
      l.*${lat && lng ? distanceField : ""}
      , GROUP_CONCAT(DISTINCT c.name) AS category_names,
      GROUP_CONCAT(DISTINCT c.type) AS category_types
    FROM listings l
    LEFT JOIN listing_categories lc ON l.id = lc.listing_id
    LEFT JOIN categories c ON lc.category_id = c.id
    LEFT JOIN addresses a ON l.id = a.listing_id AND a.is_primary = 1
  `;

    if (search) {
      whereConditions.push(`(l.title LIKE ? OR l.highlights LIKE ?)`);
      const searchVal = `%${search.trim()}%`;
      queryParams.push(searchVal, searchVal);
    }

    if (moduleId) {
      whereConditions.push(`l.module_id = ?`);
      queryParams.push(moduleId.trim());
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
        `SUM(CASE WHEN LOWER(c.type) = 'primary' AND LOWER(c.name) = LOWER(?) THEN 1 ELSE 0 END) > 0`,
      );
      queryParams.push(type.trim());
    }
    if (subtypes) {
      const values = subtypes.split(",").map((v) => v.trim());
      const placeholders = values.map(() => "LOWER(?)").join(", ");

      havingConditions.push(
        `SUM(CASE WHEN LOWER(c.type) = 'secondary' AND LOWER(c.name) IN (${placeholders}) THEN 1 ELSE 0 END) > 0`,
      );
      queryParams.push(...values);
    }
    if (amenities) {
      const values = amenities.split(",").map((v) => v.trim());
      const placeholders = values.map(() => "LOWER(?)").join(", ");

      havingConditions.push(
        `SUM(CASE WHEN LOWER(c.type) = 'amenity' AND LOWER(c.name) IN (${placeholders}) THEN 1 ELSE 0 END) = ?`,
      );
      queryParams.push(...values, values.length);
    }
    if (havingConditions.length > 0) {
      sqlQuery += ` HAVING ` + havingConditions.join(" AND ");
    }

    sqlQuery += ` ORDER BY ${orderBy} LIMIT ? OFFSET ?`;
    queryParams.push(parseInt(limit, 10), parseInt(offset, 10));

    const listingsRaw = await req.db.query(sqlQuery, queryParams);

    const listings = listingsRaw.map(
      (item) =>
        /** @type {ListingListItem} */ ({
          ...item,
          distance: item.distance
            ? parseFloat(Number(item.distance).toFixed(2))
            : null,
          category_names: item.category_names
            ? item.category_names.split(",")
            : [],
          category_types: item.category_types
            ? item.category_types.split(",")
            : [],
          categories: [],
          media: [],
          addresses: [],
        }),
    );

    if (listings.length === 0) {
      return res.sendSuccess("No listing was found", { listings: [] });
    }

    const listingIds = listings.map((l) => l.id);
    const thumbnails = listings
      .map((listing) => listing.thumbnail)
      .filter(Boolean);

    const categoryRows = listingIds.length
      ? await req.db.query(
          `SELECT
             lc.listing_id,
             c.id,
             c.name,
             c.type
           FROM listing_categories lc
           JOIN categories c ON lc.category_id = c.id
           WHERE lc.listing_id IN (${listingIds.map(() => "?").join(", ")})`,
          listingIds,
        )
      : [];

    const categoriesByListing = categoryRows.reduce((acc, row) => {
      if (!acc[row.listing_id]) acc[row.listing_id] = [];
      acc[row.listing_id].push({
        id: row.id,
        name: row.name,
        type: row.type,
      });
      return acc;
    }, {});

    const addressRows = listingIds.length
      ? await req.db.query(
          `SELECT
             listing_id,
             id,
             lat,
             lng,
             formatted,
             region,
             region_code,
             province,
             province_code,
             city,
             city_code,
             barangay,
             street,
             postal_code,
             is_primary,
             created_at,
             updated_at
           FROM addresses
           WHERE listing_id IN (${listingIds.map(() => "?").join(", ")})
           ORDER BY is_primary DESC, created_at ASC`,
          listingIds,
        )
      : [];

    const addressesByListing = addressRows.reduce((acc, row) => {
      if (!acc[row.listing_id]) acc[row.listing_id] = [];
      acc[row.listing_id].push({
        id: row.id,
        lat: row.lat,
        lng: row.lng,
        formatted: row.formatted,
        region: row.region,
        regionCode: row.region_code,
        province: row.province,
        provinceCode: row.province_code,
        city: row.city,
        cityCode: row.city_code,
        barangay: row.barangay,
        street: row.street,
        postalCode: row.postal_code,
        isPrimary: Boolean(row.is_primary),
        createdAt: row.created_at,
        updatedAt: row.updated_at,
      });
      return acc;
    }, {});

    const mediaRows = thumbnails.length
      ? await req.db.query(
          `SELECT id, src, alt, type FROM media WHERE id IN (${thumbnails
            .map(() => "?")
            .join(", ")})`,
          thumbnails,
        )
      : [];

    const mediaById = mediaRows.reduce((acc, row) => {
      acc[row.id] = {
        id: row.id,
        src: row.src || "",
        alt: row.alt || "",
        type: row.type,
      };
      return acc;
    }, {});

    const defaultAddress = {
      id: null,
      lat: null,
      lng: null,
      formatted: "",
      region: "",
      regionCode: "",
      province: "",
      provinceCode: "",
      city: "",
      cityCode: "",
      barangay: "",
      street: "",
      postalCode: "",
      isPrimary: false,
      createdAt: null,
      updatedAt: null,
    };

    const listingsWithExtras = listings.map((listing) => ({
      ...listing,
      categories: categoriesByListing[listing.id] || [],
      media: listing.thumbnail
        ? mediaById[listing.thumbnail]
          ? [mediaById[listing.thumbnail]]
          : []
        : [],
      addresses:
        addressesByListing[listing.id] &&
        addressesByListing[listing.id].length > 0
          ? addressesByListing[listing.id]
          : [defaultAddress],
    }));

    res.sendSuccess("Listings retrieved successfully", {
      listings: listingsWithExtras,
      pagination: {
        currentPage: Number(page),
        limit: limit,
        count: listingsWithExtras.length,
      },
    });
  }),
);

router.get(
  "/listings/:id",
  validateParams(getListingDetailsSchema),
  catchAsync(async (req, res) => {
    const { id } = req.params;

    const listings = await req.db.query(
      `SELECT
          l.*,
          m.name AS module_name,
          m.description AS module_description,
          mc.name AS main_category_name,
          mc.type AS main_category_type,
          mc.category_type AS main_category_category_type
        FROM listings l
        LEFT JOIN modules m ON l.module_id = m.id
        LEFT JOIN categories mc ON l.main_category_id = mc.id
        WHERE l.id = ?`,
      [id],
    );

    if (listings.length === 0) {
      return res.sendError("Listing not found", 404);
    }

    const listing = listings[0];

    const categories = await req.db.query(
      `SELECT
         c.id,
         c.name,
         c.type,
         c.category_type
       FROM listing_categories lc
       JOIN categories c ON lc.category_id = c.id
       WHERE lc.listing_id = ?`,
      [id],
    );
    const category_ids = categories.map((category) => category.id);
    const simplifiedCategories = categories.map((category) => ({
      id: category.id,
      name: category.name,
      type: category.type,
    }));

    const contacts = await req.db.query(
      `SELECT
         id,
         type,
         label,
         number,
         created_at,
         updated_at
       FROM contacts
       WHERE listing_id = ?`,
      [id],
    );

    const addresses = await req.db.query(
      `SELECT
         id,
         lat,
         lng,
         formatted,
         region,
         region_code,
         province,
         province_code,
         city,
         city_code,
         barangay,
         street,
         postal_code,
         is_primary,
         created_at,
         updated_at
       FROM addresses
       WHERE listing_id = ?`,
      [id],
    );

    const mappedAddresses = addresses.map((address) => ({
      id: address.id,
      lat: address.lat,
      lng: address.lng,
      formatted: address.formatted,
      region: address.region,
      regionCode: address.region_code,
      province: address.province,
      provinceCode: address.province_code,
      city: address.city,
      cityCode: address.city_code,
      barangay: address.barangay,
      street: address.street,
      postalCode: address.postal_code,
      isPrimary: Boolean(address.is_primary),
      createdAt: address.created_at,
      updatedAt: address.updated_at,
    }));

    const addressesResult =
      mappedAddresses.length > 0
        ? mappedAddresses
        : [
            {
              id: null,
              lat: null,
              lng: null,
              formatted: "",
              region: "",
              regionCode: "",
              province: "",
              provinceCode: "",
              city: "",
              cityCode: "",
              barangay: "",
              street: "",
              postalCode: "",
              isPrimary: false,
              createdAt: null,
              updatedAt: null,
            },
          ];

    const listingInfoRows = await req.db.query(
      `SELECT
         li.id AS section_id,
         li.key AS section_key,
         li.title AS section_title,
         cb.id AS block_id,
         cb.type AS block_type,
         cb.body_text,
         cb.body_html,
         cb.order AS block_order,
         bm.media_id,
         md.src AS media_src,
         md.alt,
         md.type AS media_type
       FROM listing_info li
       LEFT JOIN content_blocks cb ON cb.listing_info_id = li.id
       LEFT JOIN block_media bm ON bm.content_block_id = cb.id
       LEFT JOIN media md ON bm.media_id = md.id
       WHERE li.listing_id = ?
       ORDER BY li.created_at ASC, cb.order ASC, bm.created_at ASC`,
      [id],
    );

    const sectionsMap = new Map();
    const mediaIds = new Set();

    if (listing.thumbnail) {
      mediaIds.add(listing.thumbnail);
    }

    for (const row of listingInfoRows) {
      const mediaSrc = row.media_src || row.media_path;
      if (row.media_id) {
        mediaIds.add(row.media_id);
      }

      if (!sectionsMap.has(row.section_id)) {
        sectionsMap.set(row.section_id, {
          id: row.section_id,
          key: row.section_key,
          title: row.section_title,
          content_blocks: [],
          _blockMap: new Map(),
        });
      }

      const section = sectionsMap.get(row.section_id);
      if (!row.block_id) continue;

      let block = section._blockMap.get(row.block_id);
      if (!block) {
        block = {
          id: row.block_id,
          type:
            row.block_type === "sub"
              ? "subheading"
              : row.block_type === "image"
                ? "image"
                : "text",
          body_text: row.body_text,
          body_html: row.body_html,
          order: row.block_order,
          media: [],
        };
        section._blockMap.set(row.block_id, block);
        section.content_blocks.push(block);
      }

      if (row.media_id && mediaSrc) {
        block.media.push({
          id: row.media_id,
          src: mediaSrc,
          alt: row.alt || "",
          type: row.media_type,
        });
      }
    }

    const listing_info = Array.from(sectionsMap.values()).map((section) => {
      const { _blockMap, ...rest } = section;
      return rest;
    });

    const media = [];
    if (mediaIds.size > 0) {
      const ids = Array.from(mediaIds);
      const placeholders = ids.map(() => "?").join(", ");
      const mediaRows = await req.db.query(
        `SELECT id, src, media_path, alt, type FROM media WHERE id IN (${placeholders})`,
        ids,
      );
      for (const row of mediaRows) {
        media.push({
          id: row.id,
          src: row.src || row.media_path || "",
          alt: row.alt || "",
          type: row.type,
        });
      }
    }

    res.sendSuccess("Listing details retrieved successfully", {
      listing: {
        id: listing.id,
        title: listing.title,
        thumbnail: listing.thumbnail || "",
        base_price:
          listing.base_price != null ? Number(listing.base_price) : null,
        merchant_id: listing.merchant_id,
        module_id: listing.module_id,
        main_category_id: listing.main_category_id,
        status: listing.status,
        highlights: listing.highlights || "",
        email: listing.email || "",
        media,
        addresses: addressesResult,
        categories: simplifiedCategories,
        contacts,
        listing_info,
        category_ids,
      },
    });
  }),
);

router.get(
  "/me",
  authenticate,
  verifyToken,
  catchAsync(async (req, res) => {
    const userId = req.user.userId;

    const rows = await req.db.query(
      `SELECT 
        u.id,
        u.email,
        cp.username AS userName,
        cp.first_name AS firstName,
        cp.last_name AS lastName,
        cp.preferences AS preferences,
        COALESCE(
          cp.profile_picture_url,
          (
            SELECT m.media_path
            FROM media m
            WHERE m.entity_type = 'USER_PROFILE' AND m.entity_id = u.id
            ORDER BY m.created_at DESC
            LIMIT 1
          )
        ) AS profilePictureUrl
       FROM users u 
       LEFT JOIN consumer_profile cp ON u.id = cp.user_id 
       WHERE u.id = ?`,
      [userId],
    );

    if (rows.length === 0) {
      return res.sendError("User profile not found", 404);
    }

    const user = rows[0];

    res.sendSuccess("Profile retrieved", user);
  }),
);

router.post(
  "/me/profile-picture",
  authenticate,
  verifyToken,
  setMediaContext("PROFILE"),

  upload({
    fileTypes: ["images"],
    filePath: (req) => `images/users/${req.user.userId}/profile`,
  }).single("image"),

  validateFile(profilePictureSchema),
  fileIntegrityMiddleware({ allowedTypes: IMAGE_TYPES, strictMode: true }),
  compressImage("profile"),

  catchAsync(async (req, res) => {
    const userId = req.user.userId;
    const { entityType, mediaType } = req.mediaContext;
    const mediaPath = req.file.path.replace(/\\/g, "/");
    const fileHash = req.fileScanResult?.fileHash;
    const mediaId = uuidv4();

    await req.db.query(
      `INSERT INTO media (id, entity_type, entity_id, media_path, media_type, file_hash) 
      VALUES (?, ?, ?, ?, ?, ?)`,
      [mediaId, entityType, userId, mediaPath, mediaType, fileHash],
    );

    await req.db.query(
      `UPDATE consumer_profile 
       SET profile_picture_url = ? 
       WHERE user_id = ?`,
      [mediaPath, userId],
    );

    res.sendSuccess("Profile picture updated successfully", {
      mediaId,
      path: mediaPath,
    });
  }),
  handleUploadError,
);

export default router;

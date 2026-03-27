import { Router } from "express";
import { authenticate } from "../../middlewares/authenticate.js";
//import { get } from "../../routes/v1/categories.js";
import { getListings } from "../../routes/v1/listings.js";
import { catchAsync } from "../../util/catchAsync.js";
import { verifyToken } from "../../middlewares/verifyToken.js";
import { getModules } from "../../routes/v1/modules.js";
import { validateQuery } from "../../util/validation.js";
import { getListingsSchema } from "../../validations/consumer.schema.js";
import { upload } from "../../util/file/uploads.js"; 
import { fileIntegrityMiddleware } from "../../util/file/fileIntegrity.js";
import { compressImage } from "../../util/file/image-compress.js";
import { handleUploadError } from "../../util/file/unlink.js";
import { MEDIA_ENTITIES, MEDIA_TYPES } from "../../util/constants.js";
import { v4 as uuidv4 } from 'uuid';

const router = Router();

const IMAGE_TYPES = {
  'image/jpeg': ['.jpg', '.jpeg'],
  'image/png': ['.png'],
  'image/webp': ['.webp']
};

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

router.post(
  "/me/profile-picture",
  verifyToken,
  upload({
    fileTypes: ["images"],
    filePath: (req) => `images/users/${req.user.userId}/profile`
  }).single("image"),

  fileIntegrityMiddleware({
    allowedTypes: IMAGE_TYPES, 
    strictMode: true }),

  compressImage("profile"),

  catchAsync(async (req, res) => {
    if (!req.file) {
      return res.status(400).json({ success: false, message: "No image provided" }); 
    }

    const userId = req.user.userId;
    const mediaPath = req.file.path.replace(/\\/g, "/"); 
    const fileHash = req.fileScanResult?.fileHash;
    const mediaId = uuidv4();

    await req.db.query(
      `INSERT INTO media (id, entity_type, entity_id, media_path, media_type, file_hash) 
       VALUES (?, ?, ?, ?, ?, ?)`,
      [mediaId, MEDIA_ENTITIES.USER, userId, mediaPath, MEDIA_TYPES.IMAGE, fileHash]
    );

    res.sendSuccess("Profile picture updated successfully", {
      mediaId,
      path: mediaPath
    });
  }),

  handleUploadError
);

export default router;
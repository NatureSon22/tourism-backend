import { Router } from "express";
import { authenticate } from "../../middlewares/authenticate.js";
//import { get } from "../../routes/v1/categories.js";
import { getListings } from "../../routes/v1/listings.js";
import { catchAsync } from "../../util/catchAsync.js";
import { verifyToken } from "../../middlewares/verifyToken.js";
import { getModules } from "../../routes/v1/modules.js";
import { validateFile, validateQuery } from "../../util/validation.js";
import { getListingsSchema, profilePictureSchema } from "../../validations/consumer.schema.js";
import { upload } from "../../util/file/uploads.js"; 
import { fileIntegrityMiddleware } from "../../util/file/fileIntegrity.js";
import { compressImage } from "../../util/file/image-compress.js";
import { handleUploadError } from "../../util/file/unlink.js";
import { IMAGE_TYPES } from "../../util/constants.js";
import { v4 as uuidv4 } from 'uuid';
import { setMediaContext } from "../../middlewares/mediaContext.js";

const router = Router();

router.get("/listings", validateQuery(getListingsSchema), getListings);

router.get(
  "/me",
  authenticate,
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
  authenticate,
  verifyToken,
  setMediaContext('PROFILE'),

  upload({
    fileTypes: ["images"],
    filePath: (req) => `images/users/${req.user.userId}/profile`
  }).single("image"),

  validateFile(profilePictureSchema),
  fileIntegrityMiddleware({ allowedTypes: IMAGE_TYPES, strictMode: true }),
  compressImage("profile"),

  catchAsync(async (req, res) => {

    const userId = req.user.userId;
    const { entityType, mediaType, } = req.mediaContext;
    const mediaPath = req.file.path.replace(/\\/g, "/"); 
    const fileHash = req.fileScanResult?.fileHash;
    const mediaId = uuidv4();

    await req.db.query(
      `INSERT INTO media (id, entity_type, entity_id, media_path, media_type, file_hash) 
      VALUES (?, ?, ?, ?, ?, ?)`,
      [mediaId, entityType, userId, mediaPath, mediaType, fileHash]
    );

    res.sendSuccess("Profile picture updated successfully", {
      mediaId,
      path: mediaPath
    });
  }),                           
  handleUploadError
);

export default router;
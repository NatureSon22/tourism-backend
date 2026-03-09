/**
 * V1 ROUTES
 * ==========
 * Aggregates all v1 route modules into a single router.
 * Add new v1 resource routes here.
 */

import { Router } from "express";
import authRoutes from "../../controllers/v1/auth.controller.js";
import userRoutes from "../../controllers/v1/user.controller.js";
import { authenticate } from "../../middlewares/authenticate.js";
// Import other v1 route modules here

const router = Router();


router.use("/auth", authRoutes);

router.use("/users", authenticate, userRoutes);

export default router;

/**
 * V1 ROUTES
 * ==========
 * Aggregates all v1 route modules into a single router.
 * Add new v1 resource routes here.
 */

import { Router } from "express";
import authRoutes from "../../controllers/v1/auth.controller.js";
import userRoutes from "../../controllers/v1/user.controller.js";
import consumerRoutes from "../../controllers/v1/consumer.controller.js";
import { authenticate } from "../../middlewares/authenticate.js";
// Import other v1 route modules here

const router = Router();

// this will run for all routes below
// disable this and import authenticate in specific routes if you want some public endpoints
// router.use(authenticate);

router.use("/auth", authRoutes);

router.use("/consumer", authenticate, consumerRoutes)

router.use("/users", authenticate, userRoutes);

export default router;

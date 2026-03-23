import cors from "cors";
import express from "express";
import cookieParser from "cookie-parser";
import passport from "passport";
import helmet from "helmet";
import {
  csrfErrorHandler,
  csrfProtection,
  csrfTokenHandler,
  validateOrigin,
} from "../middlewares/csrf.js";
import configurePassport from "../middlewares/passport.jwt.config.js";
import requestLogger from "../middlewares/logger.middleware.js";
import { requestIdMiddleware } from "../middlewares/requestId.js";
import { responseWrapper } from "../middlewares/wrapResponses.js";
import { corsOptions } from "../config/cors.js";
import router from "../routes/router.js";
import globalErrorHandler from "../util/APIError.js";
import Database from "./database.js";
import { apiLimiter } from "../middlewares/rateLimit.js";
import { securityHeaders } from "./security.js";


// Create Express application
const app = express();
const db = new Database();
await db.initialize();


// SECURITY & CORS
app.use(securityHeaders({
  allowedOrigins: process.env.ALLOWED_ORIGINS?.split(",") 
}));

// Rate limiter to prevent brute-forcing attacks, spams, etc.
app.use(apiLimiter);

// Configure trust proxy to get real client IP behind reverse proxy
// Trust loopback, linklocal, and uniquelocal addresses
// Adjust based on your infrastructure (nginx, load balancer, etc.)
// app.set('trust proxy', ['loopback', 'linklocal', 'uniquelocal']);
app.set("trust proxy", 1);


// ============================================
// PASSPORT CONFIGURATION
// ============================================
configurePassport(db);
app.use(passport.initialize());

// Request ID - must be early so all middleware/routes can access req.requestId
app.use(requestIdMiddleware);

// Body parsers
app.use(express.json({ limit: "10kb" }));
app.use(express.urlencoded({ extended: true }));

// Misc server settings
app.set("json spaces", 2);
app.set("case sensitive routing", false);
app.set("strict routing", true);
app.set("x-powered-by", false);


// Logger Config for production use (level, method, status, etc.)
app.use(requestLogger);


// ============================================
// Response wrapper middleware
// ============================================
app.use(responseWrapper);

// ============================================
// CSRF
// ============================================
app.use(validateOrigin);
app.use(cookieParser());
app.use(csrfProtection);
app.get("/api/csrf-token", csrfTokenHandler);


// ============================================
// ROUTES
// ============================================
app.use((req, res, next) => {
  req.db = db; // Make the database instance available in controllers via req.db
  next();
});
app.use(router);

// ============================================
// 404 HANDLER
// ============================================

// This runs if no route matched the request
app.use((req, res) => {
  res.sendError(
    "Endpoint not found",
    { path: req.originalUrl },
    404,
    "RESOURCE_NOT_FOUND",
  );
});

// ============================================
// GLOBAL ERROR HANDLER
// ============================================
app.use(csrfErrorHandler);
app.use(globalErrorHandler);

// Export the app
export default app;
export { db };

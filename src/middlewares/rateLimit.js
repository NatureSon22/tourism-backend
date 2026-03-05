import rateLimit from "express-rate-limit";

export const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per window
  standardHeaders: true, // return rate limit info in headers
  legacyHeaders: false, // disable X-RateLimit headers
  message: {
    success: false,
    message: "Too many requests, please try again later.",
  },
});

export const loginLimiter = rateLimit({
  windowMs: 10 * 60 * 1000,
  max: 5, // only 5 login attempts per 10 minutes
});
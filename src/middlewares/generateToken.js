import jwt from "jsonwebtoken";
import { privateKey } from "./keys.middleware.js";

export const signAccessToken = (userId) => {
  return jwt.sign({ userId }, privateKey, {
    expiresIn: process.env.JWT_EXPIRES_IN || "24h",
    algorithm: "RS256",
  });
};

export const signRefreshToken = (userId) => {
  return jwt.sign({ userId }, privateKey, {
    expiresIn: "7d",
    algorithm: "RS256",
  });
};
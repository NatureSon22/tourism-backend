import jwt from "jsonwebtoken";
import APIError from "../util/APIError.js";
import { publicKey } from "../middlewares/keys.middleware.js"; 


export const verifyToken = (req, res, next) => {

  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return next(new APIError("No token provided", 401, "UNAUTHORIZED"));
  }

  const token = authHeader.split(" ")[1];

  jwt.verify(token, publicKey, { algorithms: ["RS256"] }, (err, decoded) => {
    if (err) {
      if (err.name === "TokenExpiredError") {
        return next(new APIError("Token has expired", 401, "TOKEN_EXPIRED"));
      }
      return next(new APIError("Invalid token", 401, "INVALID_TOKEN"));
    }

    req.user = decoded;
    
    next();
  });
};


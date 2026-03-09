import passport from "passport";
import APIError from "../util/APIError.js";

export const authenticate = (req, res, next) => {
  passport.authenticate("jwt", { session: false }, (err, user, info) => {
    if (err) {
      return next(err);
    }

    if (!user) {
      return res.status(401).json({
        success: false,
        message: info?.message || "Unauthorized. Please provide a valid token.",
        code: "UNAUTHORIZED",
      });
    }

    req.user = user;
    next();
  })(req, res, next);
};

/**
 * Middleware to check if user has specific permission
 * @param {string} permissionSlug
 */
export const requirePermission = (permissionSlug) => {
  return async (req, res, next) => {
    try {
      const user = req.user;

      if (!user) {
        throw new APIError("User not authenticated", 401, "UNAUTHORIZED");
      }
      if (user.is_super_admin) {
        return next();
      }


      const query = `
        SELECT 1
        FROM user_roles ur
        JOIN role_permissions rp ON ur.role_id = rp.role_id
        JOIN permissions p ON rp.permission_id = p.id
        WHERE ur.user_id = ? 
        AND p.slug = ?
        LIMIT 1
      `;

      const rows = await req.db.query(query, [user.id, permissionSlug]);

      if (rows.length > 0) {
        return next();
      }

      throw new APIError("You do not have permission to perform this action", 403, "FORBIDDEN");
    } catch (error) {
      next(error);
    }
  };
};

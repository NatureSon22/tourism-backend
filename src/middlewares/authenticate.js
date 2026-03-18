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
 * @param {string} permissionName - The exact name of the permission (e.g., 'MANAGE_USERS')
 */
export const requirePermission = (permissionName) => {
  return async (req, res, next) => {
    try {
      const user = req.user;
      if (!user) {
        throw new APIError("User not Permitted", 401, "UNAUTHORIZED");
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
        AND p.name = ?
        LIMIT 1
      `;  

      const rows = await req.db.query(query, [user.id, permissionName]);

      if (rows.length > 0) {
        return next();
      }

      throw new APIError("You do not have permission to perform this action", 403, "FORBIDDEN");
    } catch (error) {
      next(error);
    }
  };
};

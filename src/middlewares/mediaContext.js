

export const setMediaContext = (baseType) => {
  return async (req, res, next) => { // Added async here
    try {

      const userId = req.user.userId;

      const [userRows] = await req.db.query(
        `SELECT is_super_admin FROM users WHERE id = ? LIMIT 1`,
        [userId]
      );

      const isAdmin = userRows.is_super_admin === 1;

      let entityType;

      if (baseType === 'PROFILE') {
        entityType = isAdmin ? 'ADMIN_PROFILE' : 'USER_PROFILE';
      } else if (baseType === 'LISTING') {
        entityType = 'LISTING';
      } else if (baseType === 'FORUM') {
        entityType = 'FORUM_IMAGE';
      }

      req.mediaContext = {
        entityType,
        mediaType: "image",
      };

      next();
    } catch (error) {
      next(error);
    }
  };
};
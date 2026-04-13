import fs from "node:fs";
import path from "node:path";
import passport from "passport";
import { ExtractJwt, Strategy as JwtStrategy } from "passport-jwt";

const publicKey = fs.readFileSync(
  path.resolve(`${process.env.jwtAuthPublicPath}`),
  "utf-8",
);

const configurePassport = (db) => {
  const opts = {
    jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
    secretOrKey: publicKey,
    algorithms: ["RS256"], // TODO: Use OpenSSL to generate RSA keys for better security
  };

  passport.use(
    "jwt",
    new JwtStrategy(opts, async (jwt_payload, done) => {
      try {
        const [rows] = await db.query(
          `SELECT 
            u.id, 
            u.email, 
            u.status, 
            u.is_super_admin,
            cp.username AS userName,
            cp.first_name AS firstName,
            cp.last_name AS lastName,
            COALESCE(
              cp.profile_picture_url,
              (
                SELECT m.media_path
                FROM media m
                WHERE m.entity_type = 'USER_PROFILE' AND m.entity_id = u.id
                ORDER BY m.created_at DESC
                LIMIT 1
              )
            ) AS profilePictureUrl
          FROM users u
          LEFT JOIN consumer_profile cp ON u.id = cp.user_id
          WHERE u.id = ?`,
          [jwt_payload.userId],
        );
        const user = rows?.[0] ?? rows;

        if (!user || (Array.isArray(rows) && rows.length === 0)) {
          return done(null, false, { message: "User not found" });
        }

        return done(null, user);
      } catch (error) {
        console.error("Passport JWT Error:", error);
        return done(error, null);
      }
    }),
  );
};

export default configurePassport;

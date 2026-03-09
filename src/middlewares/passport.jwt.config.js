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
          `SELECT id, name, email, status, is_super_admin FROM users WHERE id = ?`,
          [jwt_payload.userId],
        );
        const user = rows?.[0] ?? rows;

        if (!user || (Array.isArray(rows) && rows.length === 0)) {
          return done(null, false, { message: "User not found" });
        }

        return done(null, user);
      } catch (error) {
        return done(error, null);
      }
    }),
  );
};

export default configurePassport;

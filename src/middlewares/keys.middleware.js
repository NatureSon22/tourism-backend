import fs, { access } from "fs";
import path from "path";

export const privateKey = fs.readFileSync(
  path.resolve(`${process.env.jwtAuthPrivatePath}`),
  "utf-8",
);

export const publicKey = fs.readFileSync(
  path.resolve(`${process.env.jwtAuthPublicPath}`),
  "utf-8",
);
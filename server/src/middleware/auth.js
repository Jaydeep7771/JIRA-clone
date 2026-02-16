import { StatusCodes } from "http-status-codes";
import { query } from "../config/db.js";
import { AppError } from "../utils/AppError.js";
import { verifyAccessToken } from "../utils/jwt.js";

export async function requireAuth(req, res, next) {
  const header = req.headers.authorization;
  if (!header?.startsWith("Bearer ")) throw new AppError("Unauthorized", StatusCodes.UNAUTHORIZED);

  const token = header.split(" ")[1];
  const decoded = verifyAccessToken(token);
  const result = await query("SELECT id,name,email,role FROM users WHERE id = $1", [decoded.sub]);
  if (!result.rows.length) throw new AppError("User not found", StatusCodes.UNAUTHORIZED);

  req.user = result.rows[0];
  next();
}

export function allowRoles(...roles) {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) throw new AppError("Forbidden", StatusCodes.FORBIDDEN);
    next();
  };
}

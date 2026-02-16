import bcrypt from "bcryptjs";
import { StatusCodes } from "http-status-codes";
import { query } from "../config/db.js";
import { AppError } from "../utils/AppError.js";
import { signAccessToken, signRefreshToken, verifyRefreshToken } from "../utils/jwt.js";

const tokenPayload = (user) => ({ sub: user.id, role: user.role, email: user.email });

export async function register(req, res) {
  const { name, email, password, role = "DEVELOPER" } = req.body;
  const existing = await query("SELECT id FROM users WHERE email = $1", [email]);
  if (existing.rows.length) throw new AppError("Email already in use", StatusCodes.CONFLICT);

  const hashed = await bcrypt.hash(password, 10);
  const inserted = await query(
    "INSERT INTO users (name,email,password,role) VALUES ($1,$2,$3,$4) RETURNING id,name,email,role",
    [name, email, hashed, role]
  );

  res.status(StatusCodes.CREATED).json({ user: inserted.rows[0] });
}

export async function login(req, res) {
  const { email, password } = req.body;
  const result = await query("SELECT id,name,email,password,role FROM users WHERE email = $1", [email]);
  const user = result.rows[0];
  if (!user) throw new AppError("Invalid credentials", StatusCodes.UNAUTHORIZED);

  const valid = await bcrypt.compare(password, user.password);
  if (!valid) throw new AppError("Invalid credentials", StatusCodes.UNAUTHORIZED);

  const accessToken = signAccessToken(tokenPayload(user));
  const refreshToken = signRefreshToken(tokenPayload(user));

  await query("INSERT INTO refresh_tokens (token,user_id,expires_at) VALUES ($1,$2,$3)", [
    refreshToken,
    user.id,
    new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
  ]);

  res.json({ accessToken, refreshToken, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
}

export async function refresh(req, res) {
  const { refreshToken } = req.body;
  const tokenRow = await query("SELECT token FROM refresh_tokens WHERE token = $1", [refreshToken]);
  if (!tokenRow.rows.length) throw new AppError("Invalid refresh token", StatusCodes.UNAUTHORIZED);

  const decoded = verifyRefreshToken(refreshToken);
  const userRes = await query("SELECT id,email,role FROM users WHERE id = $1", [decoded.sub]);
  if (!userRes.rows.length) throw new AppError("User not found", StatusCodes.UNAUTHORIZED);

  res.json({ accessToken: signAccessToken(tokenPayload(userRes.rows[0])) });
}

export async function logout(req, res) {
  const { refreshToken } = req.body;
  if (refreshToken) await query("DELETE FROM refresh_tokens WHERE token = $1", [refreshToken]);
  res.status(StatusCodes.NO_CONTENT).send();
}

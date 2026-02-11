import bcrypt from "bcryptjs";
import { StatusCodes } from "http-status-codes";
import { prisma } from "../config/prisma.js";
import { AppError } from "../utils/AppError.js";
import { signAccessToken, signRefreshToken, verifyRefreshToken } from "../utils/jwt.js";

function tokenPayload(user) {
  return { sub: user.id, role: user.role, email: user.email };
}

export async function register(req, res) {
  const { name, email, password, role } = req.body;
  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) throw new AppError("Email already in use", StatusCodes.CONFLICT);

  const hashed = await bcrypt.hash(password, 10);
  const user = await prisma.user.create({
    data: { name, email, password: hashed, role },
    select: { id: true, name: true, email: true, role: true }
  });

  res.status(StatusCodes.CREATED).json({ user });
}

export async function login(req, res) {
  const { email, password } = req.body;
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) throw new AppError("Invalid credentials", StatusCodes.UNAUTHORIZED);

  const valid = await bcrypt.compare(password, user.password);
  if (!valid) throw new AppError("Invalid credentials", StatusCodes.UNAUTHORIZED);

  const accessToken = signAccessToken(tokenPayload(user));
  const refreshToken = signRefreshToken(tokenPayload(user));

  await prisma.refreshToken.create({
    data: {
      token: refreshToken,
      userId: user.id,
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
    }
  });

  res.json({
    accessToken,
    refreshToken,
    user: { id: user.id, name: user.name, email: user.email, role: user.role }
  });
}

export async function refresh(req, res) {
  const { refreshToken } = req.body;
  const saved = await prisma.refreshToken.findUnique({ where: { token: refreshToken } });
  if (!saved) throw new AppError("Invalid refresh token", StatusCodes.UNAUTHORIZED);

  const decoded = verifyRefreshToken(refreshToken);
  const user = await prisma.user.findUnique({ where: { id: decoded.sub } });
  if (!user) throw new AppError("User not found", StatusCodes.UNAUTHORIZED);

  const accessToken = signAccessToken(tokenPayload(user));
  res.json({ accessToken });
}

export async function logout(req, res) {
  const { refreshToken } = req.body;
  if (refreshToken) await prisma.refreshToken.deleteMany({ where: { token: refreshToken } });
  res.status(StatusCodes.NO_CONTENT).send();
}

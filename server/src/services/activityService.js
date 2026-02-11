import { prisma } from "../config/prisma.js";

export async function logActivity({ issueId, userId, action, metadata }) {
  return prisma.activityLog.create({
    data: { issueId, userId, action, metadata }
  });
}

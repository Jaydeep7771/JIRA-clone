import { StatusCodes } from "http-status-codes";
import { prisma } from "../config/prisma.js";
import { AppError } from "../utils/AppError.js";
import { logActivity } from "../services/activityService.js";

export async function createComment(req, res) {
  const comment = await prisma.comment.create({
    data: {
      issueId: req.body.issueId,
      content: req.body.content,
      userId: req.user.id
    },
    include: { user: true }
  });

  await logActivity({
    issueId: req.body.issueId,
    userId: req.user.id,
    action: "COMMENT_ADDED",
    metadata: { commentId: comment.id }
  });

  res.status(StatusCodes.CREATED).json(comment);
}

export async function updateComment(req, res) {
  const existing = await prisma.comment.findUnique({ where: { id: req.params.id } });
  if (!existing) throw new AppError("Comment not found", StatusCodes.NOT_FOUND);

  const comment = await prisma.comment.update({
    where: { id: req.params.id },
    data: { content: req.body.content }
  });
  res.json(comment);
}

export async function deleteComment(req, res) {
  await prisma.comment.delete({ where: { id: req.params.id } });
  res.status(StatusCodes.NO_CONTENT).send();
}

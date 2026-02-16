import { StatusCodes } from "http-status-codes";
import { query } from "../config/db.js";
import { AppError } from "../utils/AppError.js";
import { logActivity } from "../services/activityService.js";

export async function createComment(req, res) {
  const comment = await query(
    `INSERT INTO comments (content,issue_id,user_id)
     VALUES ($1,$2,$3)
     RETURNING *`,
    [req.body.content, req.body.issueId, req.user.id]
  );

  await logActivity({ issueId: req.body.issueId, userId: req.user.id, action: "COMMENT_ADDED", metadata: { commentId: comment.rows[0].id } });
  res.status(StatusCodes.CREATED).json(comment.rows[0]);
}

export async function updateComment(req, res) {
  const existing = await query("SELECT id FROM comments WHERE id = $1", [req.params.id]);
  if (!existing.rows.length) throw new AppError("Comment not found", StatusCodes.NOT_FOUND);

  const updated = await query("UPDATE comments SET content = $1, updated_at = now() WHERE id = $2 RETURNING *", [req.body.content, req.params.id]);
  res.json(updated.rows[0]);
}

export async function deleteComment(req, res) {
  await query("DELETE FROM comments WHERE id = $1", [req.params.id]);
  res.status(StatusCodes.NO_CONTENT).send();
}

import { query } from "../config/db.js";

export async function logActivity({ issueId, userId, action, metadata }) {
  return query(
    "INSERT INTO activity_logs (issue_id,user_id,action,metadata) VALUES ($1,$2,$3,$4)",
    [issueId, userId, action, metadata ? JSON.stringify(metadata) : null]
  );
}

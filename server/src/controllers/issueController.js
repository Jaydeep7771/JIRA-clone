import { StatusCodes } from "http-status-codes";
import { query } from "../config/db.js";
import { AppError } from "../utils/AppError.js";
import { logActivity } from "../services/activityService.js";

const priorityOrder = { LOW: 1, MEDIUM: 2, HIGH: 3, CRITICAL: 4 };

export async function listIssues(req, res) {
  const { projectId, search, status, priority, sortBy = "created_at", sortOrder = "desc" } = req.query;
  const clauses = ["project_id = $1"];
  const params = [projectId];

  if (search) {
    params.push(`%${search}%`);
    clauses.push(`title ILIKE $${params.length}`);
  }
  if (status) {
    params.push(status);
    clauses.push(`status = $${params.length}`);
  }
  if (priority) {
    params.push(priority);
    clauses.push(`priority = $${params.length}`);
  }

  const orderCol = sortBy === "createdAt" ? "created_at" : sortBy === "status" ? "status" : "created_at";
  const q = `SELECT * FROM issues WHERE ${clauses.join(" AND ")} ORDER BY ${orderCol} ${sortOrder === "asc" ? "ASC" : "DESC"}`;
  const result = await query(q, params);
  const issues = result.rows;

  if (sortBy === "priority") {
    issues.sort((a, b) => (sortOrder === "asc" ? priorityOrder[a.priority] - priorityOrder[b.priority] : priorityOrder[b.priority] - priorityOrder[a.priority]));
  }

  res.json(issues);
}

export async function createIssue(req, res) {
  const issue = await query(
    `INSERT INTO issues (title,description,status,priority,type,project_id,assignee_id,reporter_id,due_date,labels,attachments)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11) RETURNING *`,
    [
      req.body.title,
      req.body.description ?? null,
      req.body.status,
      req.body.priority,
      req.body.type,
      req.body.projectId,
      req.body.assigneeId ?? null,
      req.user.id,
      req.body.dueDate ? new Date(req.body.dueDate) : null,
      req.body.labels ?? [],
      req.body.attachments ?? []
    ]
  );

  await logActivity({ issueId: issue.rows[0].id, userId: req.user.id, action: "ISSUE_CREATED", metadata: { title: req.body.title } });
  res.status(StatusCodes.CREATED).json(issue.rows[0]);
}

export async function updateIssue(req, res) {
  const existing = await query("SELECT * FROM issues WHERE id = $1", [req.params.id]);
  if (!existing.rows.length) throw new AppError("Issue not found", StatusCodes.NOT_FOUND);
  const curr = existing.rows[0];

  const issue = await query(
    `UPDATE issues
     SET title=$1, description=$2, status=$3, priority=$4, type=$5, assignee_id=$6, due_date=$7, labels=$8, attachments=$9, updated_at=now()
     WHERE id=$10 RETURNING *`,
    [
      req.body.title ?? curr.title,
      req.body.description ?? curr.description,
      req.body.status ?? curr.status,
      req.body.priority ?? curr.priority,
      req.body.type ?? curr.type,
      req.body.assigneeId ?? curr.assignee_id,
      req.body.dueDate ? new Date(req.body.dueDate) : curr.due_date,
      req.body.labels ?? curr.labels,
      req.body.attachments ?? curr.attachments,
      req.params.id
    ]
  );

  await logActivity({ issueId: req.params.id, userId: req.user.id, action: "ISSUE_UPDATED", metadata: req.body });
  res.json(issue.rows[0]);
}

export async function deleteIssue(req, res) {
  await query("DELETE FROM issues WHERE id = $1", [req.params.id]);
  res.status(StatusCodes.NO_CONTENT).send();
}

export async function getIssueActivity(req, res) {
  const logs = await query(
    `SELECT al.*, u.name, u.avatar_url FROM activity_logs al
     JOIN users u ON u.id = al.user_id
     WHERE al.issue_id = $1 ORDER BY al.created_at DESC`,
    [req.params.id]
  );
  res.json(logs.rows);
}

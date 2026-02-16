import { StatusCodes } from "http-status-codes";
import { query } from "../config/db.js";
import { AppError } from "../utils/AppError.js";

export async function createOrganization(req, res) {
  const r = await query(
    "INSERT INTO organizations (name,description,owner_id) VALUES ($1,$2,$3) RETURNING *",
    [req.body.name, req.body.description ?? null, req.user.id]
  );
  res.status(StatusCodes.CREATED).json(r.rows[0]);
}

export async function createProject(req, res) {
  const workflow = JSON.stringify({ columns: ["TODO", "IN_PROGRESS", "DONE"] });
  const p = await query(
    `INSERT INTO projects (name,key,description,organization_id,owner_id,default_workflow)
     VALUES ($1,$2,$3,$4,$5,$6) RETURNING *`,
    [req.body.name, req.body.key, req.body.description ?? null, req.body.organizationId, req.user.id, workflow]
  );

  await query(
    "INSERT INTO project_memberships (user_id,project_id,role) VALUES ($1,$2,$3) ON CONFLICT(user_id,project_id) DO NOTHING",
    [req.user.id, p.rows[0].id, "PROJECT_MANAGER"]
  );

  res.status(StatusCodes.CREATED).json(p.rows[0]);
}

export async function listProjects(req, res) {
  const projects = await query(
    `SELECT p.* FROM projects p
     INNER JOIN project_memberships pm ON pm.project_id = p.id
     WHERE pm.user_id = $1
     ORDER BY p.created_at DESC`,
    [req.user.id]
  );
  res.json(projects.rows);
}

export async function getProject(req, res) {
  const p = await query("SELECT * FROM projects WHERE id = $1", [req.params.id]);
  if (!p.rows.length) throw new AppError("Project not found", StatusCodes.NOT_FOUND);
  const members = await query(
    `SELECT pm.*, u.name, u.email FROM project_memberships pm
     JOIN users u ON u.id = pm.user_id WHERE pm.project_id = $1`,
    [req.params.id]
  );
  res.json({ ...p.rows[0], memberships: members.rows });
}

export async function updateProject(req, res) {
  const { name, description } = req.body;
  const p = await query(
    "UPDATE projects SET name = COALESCE($1,name), description = COALESCE($2,description), updated_at = now() WHERE id = $3 RETURNING *",
    [name ?? null, description ?? null, req.params.id]
  );
  if (!p.rows.length) throw new AppError("Project not found", StatusCodes.NOT_FOUND);
  res.json(p.rows[0]);
}

export async function deleteProject(req, res) {
  await query("DELETE FROM projects WHERE id = $1", [req.params.id]);
  res.status(StatusCodes.NO_CONTENT).send();
}

export async function inviteToProject(req, res) {
  const user = await query("SELECT id FROM users WHERE email = $1", [req.body.email]);
  if (!user.rows.length) throw new AppError("User not found", StatusCodes.NOT_FOUND);

  const membership = await query(
    `INSERT INTO project_memberships (user_id,project_id,role)
     VALUES ($1,$2,$3)
     ON CONFLICT (user_id,project_id)
     DO UPDATE SET role = EXCLUDED.role
     RETURNING *`,
    [user.rows[0].id, req.params.id, req.body.role]
  );

  res.status(StatusCodes.CREATED).json(membership.rows[0]);
}

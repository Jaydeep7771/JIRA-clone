import bcrypt from "bcryptjs";
import { query, pool } from "../src/config/db.js";

const pass = await bcrypt.hash("Password123!", 10);

const userRes = await query(
  `INSERT INTO users (name,email,password,role)
   VALUES ($1,$2,$3,$4)
   ON CONFLICT(email) DO UPDATE SET name=EXCLUDED.name
   RETURNING id`,
  ["Admin User", "admin@jiraclone.dev", pass, "ADMIN"]
);
const userId = userRes.rows[0].id;

const orgRes = await query(
  `INSERT INTO organizations (name,owner_id,description)
   VALUES ($1,$2,$3)
   RETURNING id`,
  ["Acme Organization", userId, "Seed organization"]
);

const projectRes = await query(
  `INSERT INTO projects (name,key,description,owner_id,organization_id,default_workflow)
   VALUES ($1,$2,$3,$4,$5,$6)
   ON CONFLICT(key) DO UPDATE SET name=EXCLUDED.name
   RETURNING id`,
  ["JIRA Clone", "JCL", "Seed project", userId, orgRes.rows[0].id, JSON.stringify({ columns: ["TODO", "IN_PROGRESS", "DONE"] })]
);

await query(
  `INSERT INTO project_memberships (user_id,project_id,role)
   VALUES ($1,$2,$3)
   ON CONFLICT(user_id, project_id) DO NOTHING`,
  [userId, projectRes.rows[0].id, "PROJECT_MANAGER"]
);

await query(
  `INSERT INTO issues (title,description,status,priority,type,project_id,assignee_id,reporter_id,labels,attachments)
   VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)`,
  ["Seed issue", "This is a seeded issue", "TODO", "HIGH", "STORY", projectRes.rows[0].id, userId, userId, ["seed", "onboarding"], []]
);

console.log("Seed completed");
await pool.end();

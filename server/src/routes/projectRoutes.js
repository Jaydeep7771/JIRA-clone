import { Router } from "express";
import {
  createOrganization,
  createProject,
  deleteProject,
  getProject,
  inviteToProject,
  listProjects,
  updateProject
} from "../controllers/projectController.js";
import { allowRoles, requireAuth } from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";
import { createOrganizationSchema, createProjectSchema, inviteSchema } from "../validators/projectValidator.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const router = Router();
router.use(asyncHandler(requireAuth));

router.post("/organizations", validate(createOrganizationSchema), asyncHandler(createOrganization));
router.get("/", asyncHandler(listProjects));
router.post("/", allowRoles("ADMIN", "PROJECT_MANAGER"), validate(createProjectSchema), asyncHandler(createProject));
router.get("/:id", asyncHandler(getProject));
router.put("/:id", allowRoles("ADMIN", "PROJECT_MANAGER"), asyncHandler(updateProject));
router.delete("/:id", allowRoles("ADMIN", "PROJECT_MANAGER"), asyncHandler(deleteProject));
router.post("/:id/invite", allowRoles("ADMIN", "PROJECT_MANAGER"), validate(inviteSchema), asyncHandler(inviteToProject));

export default router;

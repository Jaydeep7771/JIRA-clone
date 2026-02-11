import { Router } from "express";
import {
  createIssue,
  deleteIssue,
  getIssueActivity,
  listIssues,
  updateIssue
} from "../controllers/issueController.js";
import { allowRoles, requireAuth } from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";
import { createIssueSchema, issueQuerySchema, updateIssueSchema } from "../validators/issueValidator.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const router = Router();
router.use(asyncHandler(requireAuth));

router.get("/", validate(issueQuerySchema, "query"), asyncHandler(listIssues));
router.post("/", allowRoles("ADMIN", "PROJECT_MANAGER", "DEVELOPER"), validate(createIssueSchema), asyncHandler(createIssue));
router.put("/:id", allowRoles("ADMIN", "PROJECT_MANAGER", "DEVELOPER"), validate(updateIssueSchema), asyncHandler(updateIssue));
router.delete("/:id", allowRoles("ADMIN", "PROJECT_MANAGER"), asyncHandler(deleteIssue));
router.get("/:id/activity", asyncHandler(getIssueActivity));

export default router;

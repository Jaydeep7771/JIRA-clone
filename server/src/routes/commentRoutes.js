import { Router } from "express";
import { createComment, deleteComment, updateComment } from "../controllers/commentController.js";
import { requireAuth } from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";
import { commentSchema } from "../validators/issueValidator.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const router = Router();
router.use(asyncHandler(requireAuth));

router.post("/", validate(commentSchema), asyncHandler(createComment));
router.put("/:id", asyncHandler(updateComment));
router.delete("/:id", asyncHandler(deleteComment));

export default router;

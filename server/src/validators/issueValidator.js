import { z } from "zod";

export const createIssueSchema = z.object({
  title: z.string().min(2),
  description: z.string().optional(),
  status: z.enum(["TODO", "IN_PROGRESS", "DONE"]).default("TODO"),
  priority: z.enum(["LOW", "MEDIUM", "HIGH", "CRITICAL"]).default("MEDIUM"),
  type: z.enum(["STORY", "BUG", "TASK"]).default("TASK"),
  projectId: z.string().min(5),
  assigneeId: z.string().optional(),
  dueDate: z.string().datetime().optional(),
  labels: z.array(z.string()).default([]),
  attachments: z.array(z.string()).default([])
});

export const updateIssueSchema = createIssueSchema.partial();

export const issueQuerySchema = z.object({
  projectId: z.string().min(5),
  search: z.string().optional(),
  status: z.enum(["TODO", "IN_PROGRESS", "DONE"]).optional(),
  priority: z.enum(["LOW", "MEDIUM", "HIGH", "CRITICAL"]).optional(),
  sortBy: z.enum(["priority", "createdAt", "status"]).optional().default("createdAt"),
  sortOrder: z.enum(["asc", "desc"]).optional().default("desc")
});

export const commentSchema = z.object({
  issueId: z.string().min(5),
  content: z.string().min(1)
});

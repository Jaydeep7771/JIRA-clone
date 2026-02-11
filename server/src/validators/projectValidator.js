import { z } from "zod";

export const createOrganizationSchema = z.object({
  name: z.string().min(2),
  description: z.string().optional()
});

export const createProjectSchema = z.object({
  name: z.string().min(2),
  key: z.string().min(2).max(8).transform((v) => v.toUpperCase()),
  description: z.string().optional(),
  organizationId: z.string().min(5)
});

export const inviteSchema = z.object({
  email: z.string().email(),
  role: z.enum(["PROJECT_MANAGER", "DEVELOPER", "VIEWER"]) 
});

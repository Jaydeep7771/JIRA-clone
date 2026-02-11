import { StatusCodes } from "http-status-codes";
import { prisma } from "../config/prisma.js";
import { AppError } from "../utils/AppError.js";
import { logActivity } from "../services/activityService.js";

const priorityOrder = { LOW: 1, MEDIUM: 2, HIGH: 3, CRITICAL: 4 };

export async function listIssues(req, res) {
  const { projectId, search, status, priority, sortBy, sortOrder } = req.query;

  const issues = await prisma.issue.findMany({
    where: {
      projectId,
      ...(search ? { title: { contains: search, mode: "insensitive" } } : {}),
      ...(status ? { status } : {}),
      ...(priority ? { priority } : {})
    },
    include: { assignee: true, reporter: true, comments: true },
    orderBy: sortBy === "priority" ? { createdAt: sortOrder } : { [sortBy]: sortOrder }
  });

  if (sortBy === "priority") {
    issues.sort((a, b) =>
      sortOrder === "asc" ? priorityOrder[a.priority] - priorityOrder[b.priority] : priorityOrder[b.priority] - priorityOrder[a.priority]
    );
  }

  res.json(issues);
}

export async function createIssue(req, res) {
  const issue = await prisma.issue.create({
    data: {
      ...req.body,
      dueDate: req.body.dueDate ? new Date(req.body.dueDate) : null,
      reporterId: req.user.id
    }
  });

  await logActivity({
    issueId: issue.id,
    userId: req.user.id,
    action: "ISSUE_CREATED",
    metadata: { title: issue.title }
  });

  res.status(StatusCodes.CREATED).json(issue);
}

export async function updateIssue(req, res) {
  const existing = await prisma.issue.findUnique({ where: { id: req.params.id } });
  if (!existing) throw new AppError("Issue not found", StatusCodes.NOT_FOUND);

  const issue = await prisma.issue.update({
    where: { id: req.params.id },
    data: {
      ...req.body,
      dueDate: req.body.dueDate ? new Date(req.body.dueDate) : existing.dueDate
    }
  });

  await logActivity({
    issueId: issue.id,
    userId: req.user.id,
    action: "ISSUE_UPDATED",
    metadata: req.body
  });

  res.json(issue);
}

export async function deleteIssue(req, res) {
  await prisma.issue.delete({ where: { id: req.params.id } });
  res.status(StatusCodes.NO_CONTENT).send();
}

export async function getIssueActivity(req, res) {
  const logs = await prisma.activityLog.findMany({
    where: { issueId: req.params.id },
    include: { user: { select: { id: true, name: true, avatarUrl: true } } },
    orderBy: { createdAt: "desc" }
  });
  res.json(logs);
}

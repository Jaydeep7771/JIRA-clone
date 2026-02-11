import { StatusCodes } from "http-status-codes";
import { prisma } from "../config/prisma.js";
import { AppError } from "../utils/AppError.js";

export async function createOrganization(req, res) {
  const org = await prisma.organization.create({
    data: {
      name: req.body.name,
      description: req.body.description,
      ownerId: req.user.id
    }
  });
  res.status(StatusCodes.CREATED).json(org);
}

export async function createProject(req, res) {
  const project = await prisma.project.create({
    data: {
      ...req.body,
      ownerId: req.user.id,
      defaultWorkflow: { columns: ["TODO", "IN_PROGRESS", "DONE"] },
      memberships: {
        create: { userId: req.user.id, role: "PROJECT_MANAGER" }
      }
    },
    include: { memberships: true }
  });

  res.status(StatusCodes.CREATED).json(project);
}

export async function listProjects(req, res) {
  const projects = await prisma.project.findMany({
    where: {
      memberships: {
        some: { userId: req.user.id }
      }
    },
    include: { organization: true, memberships: true }
  });
  res.json(projects);
}

export async function getProject(req, res) {
  const project = await prisma.project.findUnique({
    where: { id: req.params.id },
    include: { memberships: { include: { user: true } } }
  });
  if (!project) throw new AppError("Project not found", StatusCodes.NOT_FOUND);
  res.json(project);
}

export async function updateProject(req, res) {
  const project = await prisma.project.update({
    where: { id: req.params.id },
    data: req.body
  });
  res.json(project);
}

export async function deleteProject(req, res) {
  await prisma.project.delete({ where: { id: req.params.id } });
  res.status(StatusCodes.NO_CONTENT).send();
}

export async function inviteToProject(req, res) {
  const projectId = req.params.id;
  const user = await prisma.user.findUnique({ where: { email: req.body.email } });
  if (!user) throw new AppError("User not found", StatusCodes.NOT_FOUND);

  const membership = await prisma.projectMembership.upsert({
    where: { userId_projectId: { userId: user.id, projectId } },
    update: { role: req.body.role },
    create: { userId: user.id, projectId, role: req.body.role }
  });

  res.status(StatusCodes.CREATED).json(membership);
}

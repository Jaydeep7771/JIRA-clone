import { PrismaClient, GlobalRole, ProjectRole, IssuePriority, IssueStatus, IssueType } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const adminPassword = await bcrypt.hash("Password123!", 10);

  const admin = await prisma.user.upsert({
    where: { email: "admin@jiraclone.dev" },
    update: {},
    create: {
      name: "Admin User",
      email: "admin@jiraclone.dev",
      password: adminPassword,
      role: GlobalRole.ADMIN
    }
  });

  const org = await prisma.organization.create({
    data: {
      name: "Acme Organization",
      ownerId: admin.id,
      description: "Seed organization"
    }
  });

  const project = await prisma.project.create({
    data: {
      name: "JIRA Clone",
      key: "JCL",
      description: "Seed project",
      ownerId: admin.id,
      organizationId: org.id,
      defaultWorkflow: { columns: ["TODO", "IN_PROGRESS", "DONE"] }
    }
  });

  await prisma.projectMembership.create({
    data: {
      userId: admin.id,
      projectId: project.id,
      role: ProjectRole.PROJECT_MANAGER
    }
  });

  await prisma.issue.create({
    data: {
      title: "Seed issue",
      description: "This is a seeded issue",
      status: IssueStatus.TODO,
      priority: IssuePriority.HIGH,
      type: IssueType.STORY,
      projectId: project.id,
      assigneeId: admin.id,
      reporterId: admin.id,
      labels: ["seed", "onboarding"],
      attachments: []
    }
  });
}

main()
  .then(async () => prisma.$disconnect())
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });

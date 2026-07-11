import { prisma } from "@/lib/prisma";
import { ApplicationsAdmin } from "./applications-admin";

export const dynamic = "force-dynamic";

export default async function AdminApplicationsPage() {
  const applications = await prisma.application.findMany({
    include: { university: true, user: true },
    orderBy: { updatedAt: "desc" },
    take: 100,
  });
  return (
    <ApplicationsAdmin
      applications={applications.map((a) => ({
        id: a.id,
        stage: a.stage,
        program: a.program,
        universityName: a.university.name,
        studentName: a.user.name,
        studentEmail: a.user.email,
      }))}
    />
  );
}

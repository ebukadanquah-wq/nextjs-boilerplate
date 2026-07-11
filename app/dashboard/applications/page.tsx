import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/api-auth";
import { ApplicationsClient } from "./applications-client";

export const dynamic = "force-dynamic";

export default async function ApplicationsPage() {
  const user = await getSessionUser();
  if (!user) return null;

  const [applications, universities] = await Promise.all([
    prisma.application.findMany({
      where: { userId: user.id },
      include: { university: true, documents: true },
      orderBy: { updatedAt: "desc" },
    }),
    prisma.university.findMany({
      orderBy: { name: "asc" },
      select: { id: true, name: true, programs: true },
    }),
  ]);

  return (
    <ApplicationsClient
      applications={applications.map((a) => ({
        id: a.id,
        stage: a.stage,
        program: a.program,
        intake: a.intake,
        universityName: a.university.name,
        documentCount: a.documents.length,
        updatedAt: a.updatedAt.toISOString(),
      }))}
      universities={universities}
    />
  );
}

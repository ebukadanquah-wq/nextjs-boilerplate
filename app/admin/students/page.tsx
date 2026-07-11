import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/api-auth";
import { StudentsClient } from "./students-client";

export const dynamic = "force-dynamic";

export default async function AdminStudentsPage() {
  const me = await getSessionUser();
  const users = await prisma.user.findMany({
    orderBy: { createdAt: "desc" },
    include: { _count: { select: { applications: true, documents: true } } },
  });

  return (
    <StudentsClient
      canEditRoles={me?.role === "ADMIN"}
      users={users.map((u) => ({
        id: u.id,
        name: u.name,
        email: u.email,
        role: u.role,
        verified: !!u.emailVerified,
        applications: u._count.applications,
        documents: u._count.documents,
      }))}
    />
  );
}

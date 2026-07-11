import { prisma } from "@/lib/prisma";
import { DocumentsAdmin } from "./documents-admin";

export const dynamic = "force-dynamic";

export default async function AdminDocumentsPage() {
  const documents = await prisma.document.findMany({
    include: { user: true },
    orderBy: [{ status: "asc" }, { createdAt: "desc" }],
    take: 100,
  });
  return (
    <DocumentsAdmin
      documents={documents.map((d) => ({
        id: d.id,
        type: d.type,
        status: d.status,
        url: d.url,
        fileName: d.fileName,
        studentName: d.user.name,
        studentEmail: d.user.email,
      }))}
    />
  );
}

import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/api-auth";
import { isCloudinaryConfigured } from "@/lib/cloudinary";
import { DocumentsClient } from "./documents-client";

export const dynamic = "force-dynamic";

export default async function DocumentsPage() {
  const user = await getSessionUser();
  if (!user) return null;

  const documents = await prisma.document.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
  });

  return (
    <DocumentsClient
      cloudinaryEnabled={isCloudinaryConfigured}
      documents={documents.map((d) => ({
        id: d.id,
        type: d.type,
        status: d.status,
        url: d.url,
        fileName: d.fileName,
        createdAt: d.createdAt.toISOString(),
      }))}
    />
  );
}

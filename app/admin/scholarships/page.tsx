import { prisma } from "@/lib/prisma";
import { ScholarshipsAdmin } from "./scholarships-admin";

export const dynamic = "force-dynamic";

export default async function AdminScholarshipsPage() {
  const scholarships = await prisma.scholarship.findMany({
    orderBy: { createdAt: "desc" },
  });
  return (
    <ScholarshipsAdmin
      scholarships={scholarships.map((s) => ({
        id: s.id,
        title: s.title,
        provider: s.provider,
        amount: s.amount,
        country: s.country,
      }))}
    />
  );
}

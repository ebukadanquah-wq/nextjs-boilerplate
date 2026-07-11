import { prisma } from "@/lib/prisma";
import { UniversitiesAdmin } from "./universities-admin";

export const dynamic = "force-dynamic";

export default async function AdminUniversitiesPage() {
  const [universities, countries] = await Promise.all([
    prisma.university.findMany({
      include: { country: true },
      orderBy: { createdAt: "desc" },
    }),
    prisma.country.findMany({ orderBy: { name: "asc" } }),
  ]);

  return (
    <UniversitiesAdmin
      countries={countries.map((c) => ({ id: c.id, name: c.name }))}
      universities={universities.map((u) => ({
        id: u.id,
        name: u.name,
        city: u.city,
        countryName: u.country?.name ?? null,
        tuition: u.tuition,
        featured: u.featured,
        scholarshipsAvailable: u.scholarshipsAvailable,
      }))}
    />
  );
}

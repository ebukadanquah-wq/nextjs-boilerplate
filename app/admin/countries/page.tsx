import { prisma } from "@/lib/prisma";
import { CountriesAdmin } from "./countries-admin";

export const dynamic = "force-dynamic";

export default async function AdminCountriesPage() {
  const countries = await prisma.country.findMany({
    orderBy: { name: "asc" },
    include: { _count: { select: { universities: true } } },
  });
  return (
    <CountriesAdmin
      countries={countries.map((c) => ({
        id: c.id,
        name: c.name,
        code: c.code,
        flag: c.flag,
        visaSuccess: c.visaSuccess,
        universities: c._count.universities,
      }))}
    />
  );
}

import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/api-auth";
import { UniversitiesBrowser } from "./universities-browser";

export const dynamic = "force-dynamic";

export default async function UniversitiesPage() {
  const user = await getSessionUser();
  if (!user) return null;

  const [countries, favorites] = await Promise.all([
    prisma.country.findMany({ orderBy: { name: "asc" } }),
    prisma.favoriteUniversity.findMany({
      where: { userId: user.id },
      select: { universityId: true },
    }),
  ]);

  return (
    <UniversitiesBrowser
      countries={countries.map((c) => ({ id: c.id, name: c.name }))}
      initialFavorites={favorites.map((f) => f.universityId)}
    />
  );
}

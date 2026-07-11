import type { Metadata } from "next";
import Link from "next/link";
import { MapPin } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/lib/utils";
import { FALLBACK_UNIVERSITIES } from "@/lib/fallback-data";

export const metadata: Metadata = {
  title: "Partner Universities",
  description:
    "Browse partner universities across the US, Canada, UK, Germany, Australia and more.",
};

export const dynamic = "force-dynamic";

type CardUni = {
  id: string;
  name: string;
  city: string | null;
  countryName: string | null;
  tuition: number | null;
  currency: string;
  scholarshipsAvailable: boolean;
  programs: string[];
};

async function getUniversities(): Promise<CardUni[]> {
  try {
    const list = await prisma.university.findMany({
      include: { country: true },
      orderBy: [{ featured: "desc" }, { name: "asc" }],
    });
    return list.map((u) => ({
      id: u.id,
      name: u.name,
      city: u.city,
      countryName: u.country?.name ?? null,
      tuition: u.tuition,
      currency: u.currency,
      scholarshipsAvailable: u.scholarshipsAvailable,
      programs: u.programs,
    }));
  } catch {
    return FALLBACK_UNIVERSITIES.map((u) => ({
      id: u.id,
      name: u.name,
      city: u.city ?? null,
      countryName: u.countryName ?? null,
      tuition: u.tuition ?? null,
      currency: u.currency ?? "USD",
      scholarshipsAvailable: u.scholarshipsAvailable ?? false,
      programs: u.programs ?? [],
    }));
  }
}

export default async function PublicUniversitiesPage() {
  const universities = await getUniversities();

  return (
    <div className="mx-auto max-w-6xl px-4 py-16 md:py-24">
      <div className="mx-auto max-w-2xl text-center">
        <h1 className="text-4xl font-bold md:text-5xl">
          Partner <span className="gold-gradient-text">Universities</span>
        </h1>
        <p className="mt-4 text-muted-foreground">
          Explore top universities. Sign in to save favorites and apply.
        </p>
      </div>

      <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {universities.map((u) => (
          <Card key={u.id}>
            <CardContent className="pt-6">
              <h3 className="font-semibold">{u.name}</h3>
              <p className="mt-1 flex items-center gap-1 text-sm text-muted-foreground">
                <MapPin className="h-3.5 w-3.5" />
                {[u.city, u.countryName].filter(Boolean).join(", ") || "—"}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {u.scholarshipsAvailable && <Badge tone="gold">Scholarships</Badge>}
                {u.programs.slice(0, 3).map((p) => (
                  <Badge key={p}>{p}</Badge>
                ))}
              </div>
              {u.tuition != null && (
                <p className="mt-3 text-sm text-muted-foreground">
                  Tuition from{" "}
                  <span className="font-semibold text-foreground">
                    {formatCurrency(u.tuition, u.currency)}
                  </span>
                  /yr
                </p>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="mt-12 text-center">
        <Link href="/register">
          <Button variant="gold" size="lg">
            Create an account to apply
          </Button>
        </Link>
      </div>
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatDate } from "@/lib/utils";
import { FALLBACK_SCHOLARSHIPS } from "@/lib/fallback-data";

export const metadata: Metadata = {
  title: "Scholarships",
  description: "Discover scholarships and funding opportunities to study abroad.",
};

export const dynamic = "force-dynamic";

type CardSch = {
  id: string;
  title: string;
  provider: string | null;
  amount: string | null;
  country: string | null;
  level: string | null;
  description: string | null;
  deadline: Date | null;
};

async function getScholarships(): Promise<CardSch[]> {
  try {
    return await prisma.scholarship.findMany({ orderBy: { createdAt: "desc" } });
  } catch {
    return FALLBACK_SCHOLARSHIPS.map((s) => ({
      id: s.id,
      title: s.title,
      provider: s.provider ?? null,
      amount: s.amount ?? null,
      country: s.country ?? null,
      level: s.level ?? null,
      description: s.description ?? null,
      deadline: null,
    }));
  }
}

export default async function PublicScholarshipsPage() {
  const scholarships = await getScholarships();

  return (
    <div className="mx-auto max-w-6xl px-4 py-16 md:py-24">
      <div className="mx-auto max-w-2xl text-center">
        <h1 className="text-4xl font-bold md:text-5xl">
          <span className="gold-gradient-text">Scholarships</span> & Funding
        </h1>
        <p className="mt-4 text-muted-foreground">
          Find funding you qualify for. Create an account to track deadlines.
        </p>
      </div>

      <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {scholarships.map((s) => (
          <Card key={s.id} className="border-gold/30">
            <CardContent className="pt-6">
              <Badge tone="gold">{s.amount ?? "Varies"}</Badge>
              <h3 className="mt-3 font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                {s.description}
              </p>
              <p className="mt-3 text-xs text-muted-foreground">
                {[s.provider, s.country, s.level].filter(Boolean).join(" · ")}
              </p>
              {s.deadline && (
                <p className="mt-1 text-xs text-muted-foreground">
                  Deadline: {formatDate(s.deadline)}
                </p>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="mt-12 text-center">
        <Link href="/register">
          <Button variant="gold" size="lg">
            Get scholarship reminders
          </Button>
        </Link>
      </div>
    </div>
  );
}

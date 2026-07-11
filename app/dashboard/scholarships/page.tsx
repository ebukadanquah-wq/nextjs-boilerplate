import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PageHeader, EmptyState } from "@/components/dashboard/widgets";
import { formatDate } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function ScholarshipsPage() {
  const scholarships = await prisma.scholarship.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <PageHeader
        title="Scholarships"
        description="Funding opportunities you may qualify for."
      />
      {scholarships.length === 0 ? (
        <EmptyState title="No scholarships available yet" />
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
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
                {/* TODO (Phase 2): scholarship application + reminders */}
                {s.link ? (
                  <Link href={s.link} target="_blank">
                    <Button variant="outline" size="sm" className="mt-4">
                      Learn more
                    </Button>
                  </Link>
                ) : (
                  <Button variant="outline" size="sm" className="mt-4" disabled>
                    Apply (coming soon)
                  </Button>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

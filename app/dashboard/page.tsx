import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/api-auth";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  PageHeader,
  StatCard,
  StageBadge,
  EmptyState,
} from "@/components/dashboard/widgets";
import { formatDate } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function DashboardOverview() {
  const user = await getSessionUser();
  if (!user) return null;

  const [applications, documents, unreadNotifications, favorites, recentApps] =
    await Promise.all([
      prisma.application.count({ where: { userId: user.id } }),
      prisma.document.count({ where: { userId: user.id } }),
      prisma.notification.count({ where: { userId: user.id, read: false } }),
      prisma.favoriteUniversity.count({ where: { userId: user.id } }),
      prisma.application.findMany({
        where: { userId: user.id },
        include: { university: true },
        orderBy: { updatedAt: "desc" },
        take: 5,
      }),
    ]);

  return (
    <div>
      <PageHeader
        title={`Welcome, ${user.name?.split(" ")[0] ?? "Student"} 👋`}
        description="Here's an overview of your study abroad journey."
        action={
          <Link href="/dashboard/applications">
            <Button variant="gold">New Application</Button>
          </Link>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Applications" value={applications} />
        <StatCard label="Documents" value={documents} />
        <StatCard label="Saved Universities" value={favorites} />
        <StatCard label="Unread Alerts" value={unreadNotifications} />
      </div>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Recent applications</CardTitle>
        </CardHeader>
        <CardContent>
          {recentApps.length === 0 ? (
            <EmptyState
              title="No applications yet"
              description="Start your first application to a partner university."
              action={
                <Link href="/dashboard/applications">
                  <Button variant="gold">Start now</Button>
                </Link>
              }
            />
          ) : (
            <ul className="divide-y divide-border">
              {recentApps.map((a) => (
                <li
                  key={a.id}
                  className="flex items-center justify-between py-3"
                >
                  <div>
                    <p className="font-medium">{a.university.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {a.program ?? "—"} · Updated {formatDate(a.updatedAt)}
                    </p>
                  </div>
                  <StageBadge stage={a.stage} />
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

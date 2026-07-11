import { prisma } from "@/lib/prisma";
import { StatCard, PageHeader } from "@/components/dashboard/widgets";
import {
  ApplicationsByStageChart,
  CountriesChart,
  MonthlyGrowthChart,
  RevenueChart,
} from "@/components/admin/charts";
import { STAGE_LABELS } from "@/lib/constants";

export const dynamic = "force-dynamic";

function monthKey(d: Date) {
  return d.toLocaleDateString("en-US", { month: "short", year: "2-digit" });
}

export default async function AdminAnalytics() {
  const [
    studentCount,
    universityCount,
    applicationCount,
    documentCount,
    appsByStageRaw,
    appsWithCountry,
    users,
    payments,
  ] = await Promise.all([
    prisma.user.count({ where: { role: "STUDENT" } }),
    prisma.university.count(),
    prisma.application.count(),
    prisma.document.count(),
    prisma.application.groupBy({ by: ["stage"], _count: true }),
    prisma.application.findMany({
      select: { university: { select: { country: { select: { name: true } } } } },
    }),
    prisma.user.findMany({ select: { createdAt: true } }),
    prisma.payment.findMany({
      where: { status: "PAID" },
      select: { amount: true, createdAt: true },
    }),
  ]);

  const appsByStage = Object.keys(STAGE_LABELS).map((stage) => ({
    stage: STAGE_LABELS[stage],
    count: appsByStageRaw.find((a) => a.stage === stage)?._count ?? 0,
  }));

  const countryMap = new Map<string, number>();
  for (const a of appsWithCountry) {
    const name = a.university.country?.name ?? "Other";
    countryMap.set(name, (countryMap.get(name) ?? 0) + 1);
  }
  const countryData = Array.from(countryMap, ([name, value]) => ({
    name,
    value,
  }));

  // Last 6 months growth + revenue.
  const months: string[] = [];
  const now = new Date();
  for (let i = 5; i >= 0; i--) {
    months.push(monthKey(new Date(now.getFullYear(), now.getMonth() - i, 1)));
  }
  const growth = months.map((month) => ({
    month,
    users: users.filter((u) => monthKey(u.createdAt) === month).length,
  }));
  const revenue = months.map((month) => ({
    month,
    revenue: payments
      .filter((p) => monthKey(p.createdAt) === month)
      .reduce((sum, p) => sum + p.amount, 0),
  }));

  return (
    <div>
      <PageHeader
        title="Analytics"
        description="Platform overview and key metrics."
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Students" value={studentCount} />
        <StatCard label="Universities" value={universityCount} />
        <StatCard label="Applications" value={applicationCount} />
        <StatCard label="Documents" value={documentCount} />
      </div>
      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <ApplicationsByStageChart data={appsByStage} />
        <CountriesChart data={countryData} />
        <MonthlyGrowthChart data={growth} />
        <RevenueChart data={revenue} />
      </div>
    </div>
  );
}

import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/api-auth";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PageHeader, EmptyState } from "@/components/dashboard/widgets";
import { formatCurrency, formatDate } from "@/lib/utils";

export const dynamic = "force-dynamic";

// Phase 2: Stripe payments. Enabled via NEXT_PUBLIC_ENABLE_PAYMENTS + STRIPE_*.
// TODO: Stripe Checkout session creation, webhook to mark PAID, PDF receipts.
export default async function PaymentsPage() {
  const user = await getSessionUser();
  if (!user) return null;

  const paymentsEnabled = process.env.NEXT_PUBLIC_ENABLE_PAYMENTS === "true";
  const payments = await prisma.payment.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <PageHeader
        title="Payments"
        description="View your payment history and receipts."
      />
      {!paymentsEnabled && (
        <p className="mb-6 rounded-lg bg-yellow-500/10 px-4 py-3 text-sm text-yellow-600">
          Online payments are not enabled yet. Set{" "}
          <code>NEXT_PUBLIC_ENABLE_PAYMENTS=true</code> and Stripe keys to enable
          checkout. (Phase 2)
        </p>
      )}
      {payments.length === 0 ? (
        <EmptyState title="No payments yet" />
      ) : (
        <Card>
          <CardContent className="pt-6">
            <ul className="divide-y divide-border">
              {payments.map((p) => (
                <li key={p.id} className="flex items-center justify-between py-3">
                  <div>
                    <p className="font-medium">
                      {formatCurrency(p.amount, p.currency)}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {p.description ?? "Payment"} · {formatDate(p.createdAt)}
                    </p>
                  </div>
                  <Badge tone={p.status === "PAID" ? "green" : "yellow"}>
                    {p.status}
                  </Badge>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

import * as React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { STAGE_LABELS } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function PageHeader({
  title,
  description,
  action,
}: {
  title: string;
  description?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
      <div>
        <h2 className="text-2xl font-bold">{title}</h2>
        {description && (
          <p className="mt-1 text-sm text-muted-foreground">{description}</p>
        )}
      </div>
      {action}
    </div>
  );
}

export function StatCard({
  label,
  value,
  hint,
}: {
  label: string;
  value: React.ReactNode;
  hint?: string;
}) {
  return (
    <Card>
      <CardContent className="pt-6">
        <p className="text-sm text-muted-foreground">{label}</p>
        <p className="mt-1 text-3xl font-bold">{value}</p>
        {hint && <p className="mt-1 text-xs text-muted-foreground">{hint}</p>}
      </CardContent>
    </Card>
  );
}

export function EmptyState({
  title,
  description,
  action,
}: {
  title: string;
  description?: string;
  action?: React.ReactNode;
}) {
  return (
    <Card>
      <CardContent className="flex flex-col items-center gap-3 py-12 text-center">
        <p className="font-medium">{title}</p>
        {description && (
          <p className="max-w-sm text-sm text-muted-foreground">{description}</p>
        )}
        {action}
      </CardContent>
    </Card>
  );
}

const STAGE_TONE: Record<string, "gold" | "blue" | "yellow" | "green" | "default"> =
  {
    DRAFT: "default",
    SUBMITTED: "blue",
    UNDER_REVIEW: "yellow",
    UNIVERSITY_REVIEW: "yellow",
    OFFER_RECEIVED: "gold",
    VISA_PROCESSING: "blue",
    COMPLETED: "green",
  };

export function StageBadge({ stage }: { stage: string }) {
  return (
    <Badge tone={STAGE_TONE[stage] ?? "default"}>
      {STAGE_LABELS[stage] ?? stage}
    </Badge>
  );
}

const DOC_TONE: Record<string, "yellow" | "green" | "red"> = {
  PENDING: "yellow",
  APPROVED: "green",
  REJECTED: "red",
};

export function DocStatusBadge({ status }: { status: string }) {
  return <Badge tone={DOC_TONE[status] ?? "yellow"}>{status}</Badge>;
}

export function Timeline({
  stages,
  current,
}: {
  stages: readonly string[];
  current: string;
}) {
  const currentIndex = stages.indexOf(current);
  return (
    <ol className="relative ml-3 border-l border-border">
      {stages.map((stage, i) => {
        const done = i <= currentIndex;
        return (
          <li key={stage} className="mb-6 ml-6">
            <span
              className={cn(
                "absolute -left-[9px] flex h-4 w-4 items-center justify-center rounded-full border",
                done
                  ? "gold-gradient-bg border-transparent"
                  : "border-border bg-background",
              )}
            />
            <p
              className={cn(
                "text-sm",
                done ? "font-medium" : "text-muted-foreground",
              )}
            >
              {STAGE_LABELS[stage] ?? stage}
            </p>
          </li>
        );
      })}
    </ol>
  );
}

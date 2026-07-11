"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";
import { PageHeader, EmptyState, StageBadge } from "@/components/dashboard/widgets";
import { APPLICATION_STAGES, STAGE_LABELS } from "@/lib/constants";

type A = {
  id: string;
  stage: string;
  program: string | null;
  universityName: string;
  studentName: string | null;
  studentEmail: string;
};

export function ApplicationsAdmin({ applications }: { applications: A[] }) {
  const router = useRouter();

  async function setStage(id: string, stage: string) {
    await fetch(`/api/applications/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ stage }),
    });
    router.refresh();
  }

  return (
    <div>
      <PageHeader
        title="Applications"
        description="Review and advance student applications."
      />
      {applications.length === 0 ? (
        <EmptyState title="No applications yet" />
      ) : (
        <Card>
          <CardContent className="overflow-x-auto pt-6">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-muted-foreground">
                  <th className="pb-3">Student</th>
                  <th className="pb-3">University</th>
                  <th className="pb-3">Program</th>
                  <th className="pb-3">Stage</th>
                  <th className="pb-3">Update</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {applications.map((a) => (
                  <tr key={a.id}>
                    <td className="py-3">
                      <p className="font-medium">{a.studentName ?? "—"}</p>
                      <p className="text-xs text-muted-foreground">
                        {a.studentEmail}
                      </p>
                    </td>
                    <td className="py-3">{a.universityName}</td>
                    <td className="py-3 text-muted-foreground">
                      {a.program ?? "—"}
                    </td>
                    <td className="py-3">
                      <StageBadge stage={a.stage} />
                    </td>
                    <td className="py-3">
                      <select
                        value={a.stage}
                        onChange={(e) => setStage(a.id, e.target.value)}
                        className="rounded-lg border border-border bg-background px-2 py-1 text-xs"
                      >
                        {APPLICATION_STAGES.map((s) => (
                          <option key={s} value={s}>
                            {STAGE_LABELS[s]}
                          </option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

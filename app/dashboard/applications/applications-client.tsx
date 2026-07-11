"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import {
  PageHeader,
  StageBadge,
  EmptyState,
  Timeline,
} from "@/components/dashboard/widgets";
import { APPLICATION_STAGES } from "@/lib/constants";
import { formatDate } from "@/lib/utils";

type App = {
  id: string;
  stage: string;
  program: string | null;
  intake: string | null;
  universityName: string;
  documentCount: number;
  updatedAt: string;
};

type Uni = { id: string; name: string; programs: string[] };

export function ApplicationsClient({
  applications,
  universities,
}: {
  applications: App[];
  universities: Uni[];
}) {
  const router = useRouter();
  const [creating, setCreating] = React.useState(false);
  const [universityId, setUniversityId] = React.useState("");
  const [program, setProgram] = React.useState("");
  const [intake, setIntake] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [expanded, setExpanded] = React.useState<string | null>(null);

  const selectedUni = universities.find((u) => u.id === universityId);

  async function create(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    const res = await fetch("/api/applications", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ universityId, program, intake }),
    });
    setLoading(false);
    if (res.ok) {
      setCreating(false);
      setUniversityId("");
      setProgram("");
      setIntake("");
      router.refresh();
    }
  }

  async function advance(id: string, stage: string) {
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
        description="Create and track your university applications."
        action={
          <Button variant="gold" onClick={() => setCreating((c) => !c)}>
            {creating ? "Cancel" : "New Application"}
          </Button>
        }
      />

      {creating && (
        <Card className="mb-6">
          <CardContent className="pt-6">
            <form onSubmit={create} className="grid gap-4 md:grid-cols-3">
              <div className="md:col-span-3">
                <Label htmlFor="uni">University</Label>
                <select
                  id="uni"
                  required
                  value={universityId}
                  onChange={(e) => setUniversityId(e.target.value)}
                  className="flex h-11 w-full rounded-xl border border-border bg-background px-4 text-sm outline-none focus:border-gold"
                >
                  <option value="">Select a university…</option>
                  {universities.map((u) => (
                    <option key={u.id} value={u.id}>
                      {u.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <Label htmlFor="program">Program</Label>
                {selectedUni && selectedUni.programs.length > 0 ? (
                  <select
                    id="program"
                    value={program}
                    onChange={(e) => setProgram(e.target.value)}
                    className="flex h-11 w-full rounded-xl border border-border bg-background px-4 text-sm outline-none focus:border-gold"
                  >
                    <option value="">Select…</option>
                    {selectedUni.programs.map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                ) : (
                  <Input
                    id="program"
                    value={program}
                    onChange={(e) => setProgram(e.target.value)}
                  />
                )}
              </div>
              <div>
                <Label htmlFor="intake">Intake</Label>
                <Input
                  id="intake"
                  placeholder="Fall 2026"
                  value={intake}
                  onChange={(e) => setIntake(e.target.value)}
                />
              </div>
              <div className="flex items-end">
                <Button type="submit" variant="gold" disabled={loading}>
                  {loading ? "Creating…" : "Create"}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {applications.length === 0 ? (
        <EmptyState
          title="No applications yet"
          description="Click 'New Application' to get started."
        />
      ) : (
        <div className="space-y-4">
          {applications.map((a) => {
            const idx = APPLICATION_STAGES.indexOf(
              a.stage as (typeof APPLICATION_STAGES)[number],
            );
            const next = APPLICATION_STAGES[idx + 1];
            const open = expanded === a.id;
            return (
              <Card key={a.id}>
                <CardContent className="pt-6">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="font-semibold">{a.universityName}</p>
                      <p className="text-xs text-muted-foreground">
                        {a.program || "—"} · {a.intake || "—"} ·{" "}
                        {a.documentCount} document(s) · Updated{" "}
                        {formatDate(a.updatedAt)}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <StageBadge stage={a.stage} />
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setExpanded(open ? null : a.id)}
                      >
                        {open ? "Hide" : "Timeline"}
                      </Button>
                      {a.stage === "DRAFT" && (
                        <Button
                          size="sm"
                          variant="gold"
                          onClick={() => advance(a.id, "SUBMITTED")}
                        >
                          Submit
                        </Button>
                      )}
                    </div>
                  </div>
                  {open && (
                    <div className="mt-4 border-t border-border pt-4">
                      <Timeline stages={APPLICATION_STAGES} current={a.stage} />
                      {next && a.stage !== "DRAFT" && (
                        <p className="text-xs text-muted-foreground">
                          Next: {next.replace(/_/g, " ")} (updated by our team)
                        </p>
                      )}
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}

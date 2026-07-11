"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Trash2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/input";
import { PageHeader, EmptyState } from "@/components/dashboard/widgets";

type S = {
  id: string;
  title: string;
  provider: string | null;
  amount: string | null;
  country: string | null;
};

export function ScholarshipsAdmin({ scholarships }: { scholarships: S[] }) {
  const router = useRouter();
  const [form, setForm] = React.useState({
    title: "",
    provider: "",
    amount: "",
    country: "",
    level: "",
    description: "",
    link: "",
    deadline: "",
  });
  const [loading, setLoading] = React.useState(false);

  function set<K extends keyof typeof form>(k: K, v: string) {
    setForm((f) => ({ ...f, [k]: v }));
  }

  async function create(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    const res = await fetch("/api/scholarships", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    setLoading(false);
    if (res.ok) {
      setForm({
        title: "",
        provider: "",
        amount: "",
        country: "",
        level: "",
        description: "",
        link: "",
        deadline: "",
      });
      router.refresh();
    }
  }

  async function remove(id: string) {
    await fetch(`/api/scholarships/${id}`, { method: "DELETE" });
    router.refresh();
  }

  return (
    <div>
      <PageHeader title="Scholarships" description="Manage funding opportunities." />
      <Card className="mb-6">
        <CardContent className="pt-6">
          <form onSubmit={create} className="grid gap-4 md:grid-cols-2">
            <div>
              <Label htmlFor="title">Title</Label>
              <Input
                id="title"
                required
                value={form.title}
                onChange={(e) => set("title", e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="provider">Provider</Label>
              <Input
                id="provider"
                value={form.provider}
                onChange={(e) => set("provider", e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="amount">Amount</Label>
              <Input
                id="amount"
                placeholder="$10,000"
                value={form.amount}
                onChange={(e) => set("amount", e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="country">Country</Label>
              <Input
                id="country"
                value={form.country}
                onChange={(e) => set("country", e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="level">Level</Label>
              <Input
                id="level"
                placeholder="Undergraduate"
                value={form.level}
                onChange={(e) => set("level", e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="deadline">Deadline</Label>
              <Input
                id="deadline"
                type="date"
                value={form.deadline}
                onChange={(e) => set("deadline", e.target.value)}
              />
            </div>
            <div className="md:col-span-2">
              <Label htmlFor="link">Link</Label>
              <Input
                id="link"
                value={form.link}
                onChange={(e) => set("link", e.target.value)}
              />
            </div>
            <div className="md:col-span-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={form.description}
                onChange={(e) => set("description", e.target.value)}
              />
            </div>
            <div className="md:col-span-2">
              <Button type="submit" variant="gold" disabled={loading}>
                {loading ? "Saving…" : "Add scholarship"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {scholarships.length === 0 ? (
        <EmptyState title="No scholarships yet" />
      ) : (
        <Card>
          <CardContent className="pt-6">
            <ul className="divide-y divide-border">
              {scholarships.map((s) => (
                <li
                  key={s.id}
                  className="flex items-center justify-between py-3"
                >
                  <div>
                    <p className="font-medium">{s.title}</p>
                    <p className="text-xs text-muted-foreground">
                      {[s.provider, s.amount, s.country]
                        .filter(Boolean)
                        .join(" · ")}
                    </p>
                  </div>
                  <button
                    aria-label="Delete"
                    onClick={() => remove(s.id)}
                    className="text-muted-foreground hover:text-red-600"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

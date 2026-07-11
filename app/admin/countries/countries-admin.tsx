"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import { PageHeader } from "@/components/dashboard/widgets";

type C = {
  id: string;
  name: string;
  code: string;
  flag: string | null;
  visaSuccess: number | null;
  universities: number;
};

export function CountriesAdmin({ countries }: { countries: C[] }) {
  const router = useRouter();
  const [form, setForm] = React.useState({
    name: "",
    code: "",
    flag: "",
    visaSuccess: "",
  });
  const [error, setError] = React.useState("");
  const [loading, setLoading] = React.useState(false);

  async function create(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    const res = await fetch("/api/countries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: form.name,
        code: form.code,
        flag: form.flag || undefined,
        visaSuccess: form.visaSuccess ? Number(form.visaSuccess) : undefined,
      }),
    });
    setLoading(false);
    if (!res.ok) {
      setError("Failed to create (code may already exist).");
      return;
    }
    setForm({ name: "", code: "", flag: "", visaSuccess: "" });
    router.refresh();
  }

  return (
    <div>
      <PageHeader title="Countries" description="Manage study destinations." />
      <Card className="mb-6">
        <CardContent className="pt-6">
          <form onSubmit={create} className="grid gap-4 md:grid-cols-4">
            <div>
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </div>
            <div>
              <Label htmlFor="code">Code</Label>
              <Input
                id="code"
                required
                maxLength={3}
                placeholder="US"
                value={form.code}
                onChange={(e) => setForm({ ...form, code: e.target.value })}
              />
            </div>
            <div>
              <Label htmlFor="flag">Flag (emoji)</Label>
              <Input
                id="flag"
                value={form.flag}
                onChange={(e) => setForm({ ...form, flag: e.target.value })}
              />
            </div>
            <div>
              <Label htmlFor="visa">Visa success %</Label>
              <Input
                id="visa"
                type="number"
                value={form.visaSuccess}
                onChange={(e) =>
                  setForm({ ...form, visaSuccess: e.target.value })
                }
              />
            </div>
            {error && (
              <p className="text-sm text-red-600 md:col-span-4">{error}</p>
            )}
            <div className="md:col-span-4">
              <Button type="submit" variant="gold" disabled={loading}>
                {loading ? "Saving…" : "Add country"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="pt-6">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-muted-foreground">
                <th className="pb-3">Country</th>
                <th className="pb-3">Code</th>
                <th className="pb-3">Visa %</th>
                <th className="pb-3">Universities</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {countries.map((c) => (
                <tr key={c.id}>
                  <td className="py-3 font-medium">
                    {c.flag} {c.name}
                  </td>
                  <td className="py-3 text-muted-foreground">{c.code}</td>
                  <td className="py-3">{c.visaSuccess ?? "—"}</td>
                  <td className="py-3">{c.universities}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}

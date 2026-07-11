"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Trash2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { PageHeader, EmptyState } from "@/components/dashboard/widgets";
import { formatCurrency } from "@/lib/utils";

type Uni = {
  id: string;
  name: string;
  city: string | null;
  countryName: string | null;
  tuition: number | null;
  featured: boolean;
  scholarshipsAvailable: boolean;
};

export function UniversitiesAdmin({
  universities,
  countries,
}: {
  universities: Uni[];
  countries: { id: string; name: string }[];
}) {
  const router = useRouter();
  const [show, setShow] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState("");
  const [form, setForm] = React.useState({
    name: "",
    countryId: "",
    city: "",
    tuition: "",
    programs: "",
    requirements: "",
    website: "",
    description: "",
    scholarshipsAvailable: false,
    featured: false,
  });

  function set<K extends keyof typeof form>(k: K, v: (typeof form)[K]) {
    setForm((f) => ({ ...f, [k]: v }));
  }

  async function create(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    const res = await fetch("/api/universities", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: form.name,
        countryId: form.countryId,
        city: form.city,
        tuition: form.tuition ? Number(form.tuition) : undefined,
        programs: form.programs
          ? form.programs.split(",").map((p) => p.trim())
          : [],
        requirements: form.requirements
          ? form.requirements.split(",").map((p) => p.trim())
          : [],
        website: form.website,
        description: form.description,
        scholarshipsAvailable: form.scholarshipsAvailable,
        featured: form.featured,
      }),
    });
    setLoading(false);
    if (!res.ok) {
      const d = await res.json();
      setError(d.error || "Failed to create");
      return;
    }
    setShow(false);
    setForm({
      name: "",
      countryId: "",
      city: "",
      tuition: "",
      programs: "",
      requirements: "",
      website: "",
      description: "",
      scholarshipsAvailable: false,
      featured: false,
    });
    router.refresh();
  }

  async function remove(id: string) {
    await fetch(`/api/universities/${id}`, { method: "DELETE" });
    router.refresh();
  }

  return (
    <div>
      <PageHeader
        title="Universities"
        description="Create and manage partner universities."
        action={
          <Button variant="gold" onClick={() => setShow((s) => !s)}>
            {show ? "Cancel" : "Add University"}
          </Button>
        }
      />

      {show && (
        <Card className="mb-6">
          <CardContent className="pt-6">
            <form onSubmit={create} className="grid gap-4 md:grid-cols-2">
              <div>
                <Label htmlFor="name">Name</Label>
                <Input
                  id="name"
                  required
                  value={form.name}
                  onChange={(e) => set("name", e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="country">Country</Label>
                <select
                  id="country"
                  value={form.countryId}
                  onChange={(e) => set("countryId", e.target.value)}
                  className="flex h-11 w-full rounded-xl border border-border bg-background px-4 text-sm outline-none focus:border-gold"
                >
                  <option value="">Select…</option>
                  {countries.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <Label htmlFor="city">City</Label>
                <Input
                  id="city"
                  value={form.city}
                  onChange={(e) => set("city", e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="tuition">Tuition (per year)</Label>
                <Input
                  id="tuition"
                  type="number"
                  value={form.tuition}
                  onChange={(e) => set("tuition", e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="programs">Programs (comma-separated)</Label>
                <Input
                  id="programs"
                  value={form.programs}
                  onChange={(e) => set("programs", e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="requirements">
                  Requirements (comma-separated)
                </Label>
                <Input
                  id="requirements"
                  value={form.requirements}
                  onChange={(e) => set("requirements", e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="website">Website</Label>
                <Input
                  id="website"
                  value={form.website}
                  onChange={(e) => set("website", e.target.value)}
                />
              </div>
              <div className="flex items-end gap-4">
                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={form.scholarshipsAvailable}
                    onChange={(e) =>
                      set("scholarshipsAvailable", e.target.checked)
                    }
                  />
                  Scholarships
                </label>
                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={form.featured}
                    onChange={(e) => set("featured", e.target.checked)}
                  />
                  Featured
                </label>
              </div>
              <div className="md:col-span-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={form.description}
                  onChange={(e) => set("description", e.target.value)}
                />
              </div>
              {error && (
                <p className="text-sm text-red-600 md:col-span-2">{error}</p>
              )}
              <div className="md:col-span-2">
                <Button type="submit" variant="gold" disabled={loading}>
                  {loading ? "Saving…" : "Create university"}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {universities.length === 0 ? (
        <EmptyState title="No universities yet" />
      ) : (
        <Card>
          <CardContent className="overflow-x-auto pt-6">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-muted-foreground">
                  <th className="pb-3">Name</th>
                  <th className="pb-3">Location</th>
                  <th className="pb-3">Tuition</th>
                  <th className="pb-3">Flags</th>
                  <th className="pb-3"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {universities.map((u) => (
                  <tr key={u.id}>
                    <td className="py-3 font-medium">{u.name}</td>
                    <td className="py-3 text-muted-foreground">
                      {[u.city, u.countryName].filter(Boolean).join(", ") || "—"}
                    </td>
                    <td className="py-3">
                      {u.tuition != null ? formatCurrency(u.tuition) : "—"}
                    </td>
                    <td className="py-3">
                      <div className="flex gap-1">
                        {u.featured && <Badge tone="gold">Featured</Badge>}
                        {u.scholarshipsAvailable && <Badge>Scholarships</Badge>}
                      </div>
                    </td>
                    <td className="py-3 text-right">
                      <button
                        aria-label="Delete"
                        onClick={() => remove(u.id)}
                        className="text-muted-foreground hover:text-red-600"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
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

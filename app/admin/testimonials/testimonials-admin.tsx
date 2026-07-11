"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Trash2, Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { PageHeader, EmptyState } from "@/components/dashboard/widgets";

type T = {
  id: string;
  name: string;
  role: string | null;
  country: string | null;
  quote: string;
  rating: number;
  featured: boolean;
};

export function TestimonialsAdmin({ testimonials }: { testimonials: T[] }) {
  const router = useRouter();
  const [form, setForm] = React.useState({
    name: "",
    role: "",
    country: "",
    quote: "",
    rating: "5",
    featured: false,
  });
  const [loading, setLoading] = React.useState(false);

  async function create(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    const res = await fetch("/api/testimonials", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: form.name,
        role: form.role,
        country: form.country,
        quote: form.quote,
        rating: Number(form.rating),
        featured: form.featured,
      }),
    });
    setLoading(false);
    if (res.ok) {
      setForm({
        name: "",
        role: "",
        country: "",
        quote: "",
        rating: "5",
        featured: false,
      });
      router.refresh();
    }
  }

  async function remove(id: string) {
    await fetch(`/api/testimonials/${id}`, { method: "DELETE" });
    router.refresh();
  }

  return (
    <div>
      <PageHeader
        title="Testimonials"
        description="Manage student success stories."
      />
      <Card className="mb-6">
        <CardContent className="pt-6">
          <form onSubmit={create} className="grid gap-4 md:grid-cols-2">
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
              <Label htmlFor="role">Role</Label>
              <Input
                id="role"
                placeholder="MSc student, University of Toronto"
                value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value })}
              />
            </div>
            <div>
              <Label htmlFor="country">Country</Label>
              <Input
                id="country"
                value={form.country}
                onChange={(e) => setForm({ ...form, country: e.target.value })}
              />
            </div>
            <div>
              <Label htmlFor="rating">Rating (1-5)</Label>
              <Input
                id="rating"
                type="number"
                min={1}
                max={5}
                value={form.rating}
                onChange={(e) => setForm({ ...form, rating: e.target.value })}
              />
            </div>
            <div className="md:col-span-2">
              <Label htmlFor="quote">Quote</Label>
              <Textarea
                id="quote"
                required
                value={form.quote}
                onChange={(e) => setForm({ ...form, quote: e.target.value })}
              />
            </div>
            <label className="flex items-center gap-2 text-sm md:col-span-2">
              <input
                type="checkbox"
                checked={form.featured}
                onChange={(e) =>
                  setForm({ ...form, featured: e.target.checked })
                }
              />
              Feature on homepage
            </label>
            <div className="md:col-span-2">
              <Button type="submit" variant="gold" disabled={loading}>
                {loading ? "Saving…" : "Add testimonial"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {testimonials.length === 0 ? (
        <EmptyState title="No testimonials yet" />
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {testimonials.map((t) => (
            <Card key={t.id}>
              <CardContent className="pt-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-semibold">{t.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {[t.role, t.country].filter(Boolean).join(" · ")}
                    </p>
                  </div>
                  <button
                    aria-label="Delete"
                    onClick={() => remove(t.id)}
                    className="text-muted-foreground hover:text-red-600"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
                <div className="mt-2 flex items-center gap-0.5">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-gold text-gold" />
                  ))}
                  {t.featured && (
                    <Badge tone="gold" className="ml-2">
                      Featured
                    </Badge>
                  )}
                </div>
                <p className="mt-2 text-sm text-muted-foreground">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

"use client";

import * as React from "react";
import { Heart, MapPin, Search } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { PageHeader, EmptyState } from "@/components/dashboard/widgets";
import { cn, formatCurrency } from "@/lib/utils";

type Uni = {
  id: string;
  name: string;
  city: string | null;
  tuition: number | null;
  currency: string;
  scholarshipsAvailable: boolean;
  programs: string[];
  ranking: number | null;
  country: { name: string } | null;
};

export function UniversitiesBrowser({
  countries,
  initialFavorites,
}: {
  countries: { id: string; name: string }[];
  initialFavorites: string[];
}) {
  const [q, setQ] = React.useState("");
  const [country, setCountry] = React.useState("");
  const [scholarships, setScholarships] = React.useState(false);
  const [favoritesOnly, setFavoritesOnly] = React.useState(false);
  const [universities, setUniversities] = React.useState<Uni[]>([]);
  const [favorites, setFavorites] = React.useState<string[]>(initialFavorites);
  const [loading, setLoading] = React.useState(true);

  const load = React.useCallback(async () => {
    setLoading(true);
    const params = new URLSearchParams();
    if (q) params.set("q", q);
    if (country) params.set("country", country);
    if (scholarships) params.set("scholarships", "true");
    const res = await fetch(`/api/universities?${params.toString()}`);
    const data = await res.json();
    setUniversities(data.universities ?? []);
    setLoading(false);
  }, [q, country, scholarships]);

  React.useEffect(() => {
    const t = setTimeout(load, 250);
    return () => clearTimeout(t);
  }, [load]);

  async function toggleFavorite(id: string) {
    setFavorites((f) =>
      f.includes(id) ? f.filter((x) => x !== id) : [...f, id],
    );
    await fetch("/api/favorites", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ universityId: id }),
    });
  }

  const visible = favoritesOnly
    ? universities.filter((u) => favorites.includes(u.id))
    : universities;

  return (
    <div>
      <PageHeader
        title="Universities"
        description="Search, filter and save universities you're interested in."
      />

      <div className="mb-6 flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-56">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            className="pl-9"
            placeholder="Search universities…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </div>
        <select
          value={country}
          onChange={(e) => setCountry(e.target.value)}
          className="h-11 rounded-xl border border-border bg-background px-4 text-sm outline-none focus:border-gold"
        >
          <option value="">All countries</option>
          {countries.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={scholarships}
            onChange={(e) => setScholarships(e.target.checked)}
          />
          Scholarships
        </label>
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={favoritesOnly}
            onChange={(e) => setFavoritesOnly(e.target.checked)}
          />
          Saved only
        </label>
      </div>

      {loading ? (
        <p className="text-sm text-muted-foreground">Loading…</p>
      ) : visible.length === 0 ? (
        <EmptyState title="No universities found" description="Try adjusting your filters." />
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((u) => {
            const fav = favorites.includes(u.id);
            return (
              <Card key={u.id}>
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between">
                    <h3 className="font-semibold">{u.name}</h3>
                    <button
                      aria-label="Save"
                      onClick={() => toggleFavorite(u.id)}
                    >
                      <Heart
                        className={cn(
                          "h-5 w-5 transition-colors",
                          fav
                            ? "fill-gold text-gold"
                            : "text-muted-foreground",
                        )}
                      />
                    </button>
                  </div>
                  <p className="mt-1 flex items-center gap-1 text-sm text-muted-foreground">
                    <MapPin className="h-3.5 w-3.5" />
                    {[u.city, u.country?.name].filter(Boolean).join(", ") || "—"}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {u.scholarshipsAvailable && (
                      <Badge tone="gold">Scholarships</Badge>
                    )}
                    {u.ranking && <Badge>#{u.ranking} ranked</Badge>}
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {u.programs.slice(0, 3).map((p) => (
                      <Badge key={p}>{p}</Badge>
                    ))}
                  </div>
                  {u.tuition != null && (
                    <p className="mt-3 text-sm text-muted-foreground">
                      Tuition from{" "}
                      <span className="font-semibold text-foreground">
                        {formatCurrency(u.tuition, u.currency)}
                      </span>
                      /yr
                    </p>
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

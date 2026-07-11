"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";

// Phase 2 scaffold — submits to /api/contact as an interim channel until the
// full appointment/booking API (with calendar + Zoom/Meet) is implemented.
export function AppointmentForm() {
  const [form, setForm] = React.useState({
    name: "",
    email: "",
    date: "",
    topic: "",
  });
  const [sent, setSent] = React.useState(false);
  const [loading, setLoading] = React.useState(false);

  function set(k: keyof typeof form, v: string) {
    setForm((f) => ({ ...f, [k]: v }));
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: form.name,
        email: form.email,
        subject: `Consultation request — ${form.date || "flexible"}`,
        message: `Preferred date: ${form.date}\nTopic: ${form.topic}`,
      }),
    });
    setLoading(false);
    setSent(true);
  }

  if (sent) {
    return (
      <div className="py-8 text-center">
        <p className="text-lg font-semibold">Request received! 📅</p>
        <p className="mt-2 text-sm text-muted-foreground">
          We&apos;ll email you to confirm your consultation slot.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4 md:grid-cols-2">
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
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          type="email"
          required
          value={form.email}
          onChange={(e) => set("email", e.target.value)}
        />
      </div>
      <div>
        <Label htmlFor="date">Preferred date</Label>
        <Input
          id="date"
          type="date"
          value={form.date}
          onChange={(e) => set("date", e.target.value)}
        />
      </div>
      <div>
        <Label htmlFor="topic">Topic</Label>
        <Input
          id="topic"
          placeholder="Undergraduate admissions"
          value={form.topic}
          onChange={(e) => set("topic", e.target.value)}
        />
      </div>
      <div className="md:col-span-2">
        <Button type="submit" variant="gold" className="w-full" disabled={loading}>
          {loading ? "Requesting…" : "Request consultation"}
        </Button>
      </div>
    </form>
  );
}

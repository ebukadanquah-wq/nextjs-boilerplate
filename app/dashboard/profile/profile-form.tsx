"use client";

import * as React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/input";
import { PageHeader } from "@/components/dashboard/widgets";

type Profile = {
  name: string;
  phone: string;
  dateOfBirth: string;
  nationality: string;
  gender: string;
  address: string;
  city: string;
  country: string;
  bio: string;
  educationLevel: string;
  gpa: string;
  intendedIntake: string;
};

export function ProfileForm({ initial }: { initial: Profile }) {
  const [form, setForm] = React.useState(initial);
  const [status, setStatus] = React.useState<"idle" | "saving" | "saved" | "error">(
    "idle",
  );

  function update(key: keyof Profile, value: string) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("saving");
    const res = await fetch("/api/profile", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    setStatus(res.ok ? "saved" : "error");
  }

  const field = (
    key: keyof Profile,
    label: string,
    type = "text",
  ) => (
    <div>
      <Label htmlFor={key}>{label}</Label>
      <Input
        id={key}
        type={type}
        value={form[key]}
        onChange={(e) => update(key, e.target.value)}
      />
    </div>
  );

  return (
    <div>
      <PageHeader
        title="Profile"
        description="Keep your information up to date for smoother applications."
      />
      <form onSubmit={onSubmit}>
        <Card>
          <CardContent className="grid gap-4 pt-6 md:grid-cols-2">
            {field("name", "Full name")}
            {field("phone", "Phone")}
            {field("dateOfBirth", "Date of birth", "date")}
            {field("nationality", "Nationality")}
            {field("gender", "Gender")}
            {field("city", "City")}
            {field("country", "Country")}
            {field("educationLevel", "Education level")}
            {field("gpa", "GPA")}
            {field("intendedIntake", "Intended intake")}
            <div className="md:col-span-2">
              <Label htmlFor="address">Address</Label>
              <Input
                id="address"
                value={form.address}
                onChange={(e) => update("address", e.target.value)}
              />
            </div>
            <div className="md:col-span-2">
              <Label htmlFor="bio">Bio</Label>
              <Textarea
                id="bio"
                value={form.bio}
                onChange={(e) => update("bio", e.target.value)}
              />
            </div>
          </CardContent>
        </Card>
        <div className="mt-4 flex items-center gap-3">
          <Button type="submit" variant="gold" disabled={status === "saving"}>
            {status === "saving" ? "Saving…" : "Save changes"}
          </Button>
          {status === "saved" && (
            <span className="text-sm text-green-600">Saved!</span>
          )}
          {status === "error" && (
            <span className="text-sm text-red-600">Something went wrong.</span>
          )}
        </div>
      </form>
    </div>
  );
}

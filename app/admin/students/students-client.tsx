"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/dashboard/widgets";

type U = {
  id: string;
  name: string | null;
  email: string;
  role: string;
  verified: boolean;
  applications: number;
  documents: number;
};

export function StudentsClient({
  users,
  canEditRoles,
}: {
  users: U[];
  canEditRoles: boolean;
}) {
  const router = useRouter();

  async function setRole(id: string, role: string) {
    await fetch(`/api/admin/students/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ role }),
    });
    router.refresh();
  }

  return (
    <div>
      <PageHeader
        title="Students & Users"
        description="Manage platform users and their roles."
      />
      <Card>
        <CardContent className="overflow-x-auto pt-6">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-muted-foreground">
                <th className="pb-3">Name</th>
                <th className="pb-3">Email</th>
                <th className="pb-3">Verified</th>
                <th className="pb-3">Apps</th>
                <th className="pb-3">Docs</th>
                <th className="pb-3">Role</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {users.map((u) => (
                <tr key={u.id}>
                  <td className="py-3 font-medium">{u.name ?? "—"}</td>
                  <td className="py-3 text-muted-foreground">{u.email}</td>
                  <td className="py-3">
                    <Badge tone={u.verified ? "green" : "yellow"}>
                      {u.verified ? "Yes" : "No"}
                    </Badge>
                  </td>
                  <td className="py-3">{u.applications}</td>
                  <td className="py-3">{u.documents}</td>
                  <td className="py-3">
                    {canEditRoles ? (
                      <select
                        value={u.role}
                        onChange={(e) => setRole(u.id, e.target.value)}
                        className="rounded-lg border border-border bg-background px-2 py-1 text-xs"
                      >
                        <option value="STUDENT">STUDENT</option>
                        <option value="STAFF">STAFF</option>
                        <option value="ADMIN">ADMIN</option>
                      </select>
                    ) : (
                      <Badge>{u.role}</Badge>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}

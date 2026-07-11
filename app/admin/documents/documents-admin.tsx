"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { ExternalLink } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  PageHeader,
  EmptyState,
  DocStatusBadge,
} from "@/components/dashboard/widgets";
import { DOCUMENT_TYPES } from "@/lib/constants";

type D = {
  id: string;
  type: string;
  status: string;
  url: string;
  fileName: string | null;
  studentName: string | null;
  studentEmail: string;
};

export function DocumentsAdmin({ documents }: { documents: D[] }) {
  const router = useRouter();

  async function review(id: string, status: string) {
    await fetch(`/api/documents/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    router.refresh();
  }

  return (
    <div>
      <PageHeader
        title="Documents"
        description="Verify and approve student documents."
      />
      {documents.length === 0 ? (
        <EmptyState title="No documents uploaded yet" />
      ) : (
        <Card>
          <CardContent className="overflow-x-auto pt-6">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-muted-foreground">
                  <th className="pb-3">Student</th>
                  <th className="pb-3">Document</th>
                  <th className="pb-3">Status</th>
                  <th className="pb-3">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {documents.map((d) => (
                  <tr key={d.id}>
                    <td className="py-3">
                      <p className="font-medium">{d.studentName ?? "—"}</p>
                      <p className="text-xs text-muted-foreground">
                        {d.studentEmail}
                      </p>
                    </td>
                    <td className="py-3">
                      <a
                        href={d.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 hover:text-gold"
                      >
                        {DOCUMENT_TYPES.find((t) => t.value === d.type)?.label ??
                          d.type}
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </td>
                    <td className="py-3">
                      <DocStatusBadge status={d.status} />
                    </td>
                    <td className="py-3">
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => review(d.id, "APPROVED")}
                        >
                          Approve
                        </Button>
                        <Button
                          size="sm"
                          variant="danger"
                          onClick={() => review(d.id, "REJECTED")}
                        >
                          Reject
                        </Button>
                      </div>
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

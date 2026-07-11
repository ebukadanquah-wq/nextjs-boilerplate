"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Trash2, ExternalLink } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import {
  PageHeader,
  EmptyState,
  DocStatusBadge,
} from "@/components/dashboard/widgets";
import { DOCUMENT_TYPES } from "@/lib/constants";
import { formatDate } from "@/lib/utils";

type Doc = {
  id: string;
  type: string;
  status: string;
  url: string;
  fileName: string | null;
  createdAt: string;
};

export function DocumentsClient({
  documents,
  cloudinaryEnabled,
}: {
  documents: Doc[];
  cloudinaryEnabled: boolean;
}) {
  const router = useRouter();
  const [type, setType] = React.useState<string>(DOCUMENT_TYPES[0].value);
  const [file, setFile] = React.useState<File | null>(null);
  const [manualUrl, setManualUrl] = React.useState("");
  const [status, setStatus] = React.useState<string>("");
  const [loading, setLoading] = React.useState(false);

  async function uploadToCloudinary(f: File): Promise<{ url: string; publicId: string }> {
    const signRes = await fetch("/api/upload", { method: "POST" });
    if (!signRes.ok) throw new Error("Uploads are not configured");
    const sign = await signRes.json();
    const body = new FormData();
    body.append("file", f);
    body.append("api_key", sign.apiKey);
    body.append("timestamp", String(sign.timestamp));
    body.append("signature", sign.signature);
    body.append("folder", sign.folder);
    const res = await fetch(
      `https://api.cloudinary.com/v1_1/${sign.cloudName}/auto/upload`,
      { method: "POST", body },
    );
    const data = await res.json();
    if (!res.ok) throw new Error(data.error?.message || "Upload failed");
    return { url: data.secure_url, publicId: data.public_id };
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("");
    setLoading(true);
    try {
      let url = manualUrl;
      let publicId: string | undefined;
      let fileName = manualUrl.split("/").pop();

      if (cloudinaryEnabled && file) {
        const uploaded = await uploadToCloudinary(file);
        url = uploaded.url;
        publicId = uploaded.publicId;
        fileName = file.name;
      }

      if (!url) {
        setStatus("Provide a file or a URL.");
        setLoading(false);
        return;
      }

      const res = await fetch("/api/documents", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type, url, publicId, fileName }),
      });
      if (!res.ok) throw new Error("Failed to save document");
      setManualUrl("");
      setFile(null);
      router.refresh();
    } catch (err) {
      setStatus(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setLoading(false);
    }
  }

  async function remove(id: string) {
    await fetch(`/api/documents/${id}`, { method: "DELETE" });
    router.refresh();
  }

  return (
    <div>
      <PageHeader
        title="Documents"
        description="Upload the documents required for your applications."
      />

      <Card className="mb-6">
        <CardContent className="pt-6">
          {!cloudinaryEnabled && (
            <p className="mb-4 rounded-lg bg-yellow-500/10 px-4 py-2 text-sm text-yellow-600">
              Cloudinary isn&apos;t configured, so file uploads are disabled.
              You can paste a document URL below instead. (Set CLOUDINARY_* env
              vars to enable direct uploads.)
            </p>
          )}
          <form onSubmit={onSubmit} className="grid gap-4 md:grid-cols-3">
            <div>
              <Label htmlFor="type">Document type</Label>
              <select
                id="type"
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="flex h-11 w-full rounded-xl border border-border bg-background px-4 text-sm outline-none focus:border-gold"
              >
                {DOCUMENT_TYPES.map((d) => (
                  <option key={d.value} value={d.value}>
                    {d.label}
                  </option>
                ))}
              </select>
            </div>
            {cloudinaryEnabled ? (
              <div>
                <Label htmlFor="file">File</Label>
                <input
                  id="file"
                  type="file"
                  onChange={(e) => setFile(e.target.files?.[0] ?? null)}
                  className="block w-full text-sm text-muted-foreground file:mr-3 file:rounded-full file:border-0 file:bg-gold/15 file:px-4 file:py-2 file:text-sm file:text-gold-dark"
                />
              </div>
            ) : (
              <div>
                <Label htmlFor="url">Document URL</Label>
                <Input
                  id="url"
                  placeholder="https://…"
                  value={manualUrl}
                  onChange={(e) => setManualUrl(e.target.value)}
                />
              </div>
            )}
            <div className="flex items-end">
              <Button type="submit" variant="gold" disabled={loading}>
                {loading ? "Uploading…" : "Add document"}
              </Button>
            </div>
          </form>
          {status && <p className="mt-3 text-sm text-red-600">{status}</p>}
        </CardContent>
      </Card>

      {documents.length === 0 ? (
        <EmptyState title="No documents uploaded yet" />
      ) : (
        <Card>
          <CardContent className="pt-6">
            <ul className="divide-y divide-border">
              {documents.map((d) => (
                <li
                  key={d.id}
                  className="flex items-center justify-between py-3"
                >
                  <div className="min-w-0">
                    <p className="font-medium">
                      {DOCUMENT_TYPES.find((t) => t.value === d.type)?.label ??
                        d.type}
                    </p>
                    <p className="truncate text-xs text-muted-foreground">
                      {d.fileName || d.url} · {formatDate(d.createdAt)}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <DocStatusBadge status={d.status} />
                    <a href={d.url} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="h-4 w-4 text-muted-foreground hover:text-foreground" />
                    </a>
                    <button
                      aria-label="Delete"
                      onClick={() => remove(d.id)}
                      className="text-muted-foreground hover:text-red-600"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

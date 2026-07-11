import type { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/dashboard/widgets";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Blog",
  description: "Guides and news on studying abroad, visas and scholarships.",
};

export const dynamic = "force-dynamic";

async function getPosts() {
  try {
    return await prisma.blogPost.findMany({
      where: { published: true },
      orderBy: { createdAt: "desc" },
    });
  } catch {
    return [];
  }
}

export default async function BlogPage() {
  const posts = await getPosts();

  return (
    <div className="mx-auto max-w-5xl px-4 py-16 md:py-24">
      <div className="mx-auto max-w-2xl text-center">
        <h1 className="text-4xl font-bold md:text-5xl">
          DQ-ENROLL <span className="gold-gradient-text">Blog</span>
        </h1>
        <p className="mt-4 text-muted-foreground">
          Study abroad guides, visa tips and scholarship news.
        </p>
      </div>

      <div className="mt-12">
        {posts.length === 0 ? (
          <EmptyState
            title="No posts published yet"
            description="Our team is preparing helpful guides. Check back soon!"
          />
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {posts.map((p) => (
              <Link key={p.id} href={`/blog/${p.slug}`}>
                <Card className="h-full transition-colors hover:border-gold">
                  <CardContent className="pt-6">
                    {p.category && <Badge tone="gold">{p.category}</Badge>}
                    <h2 className="mt-3 text-xl font-semibold">{p.title}</h2>
                    {p.excerpt && (
                      <p className="mt-2 text-sm text-muted-foreground">
                        {p.excerpt}
                      </p>
                    )}
                    <p className="mt-3 text-xs text-muted-foreground">
                      {formatDate(p.createdAt)}
                    </p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

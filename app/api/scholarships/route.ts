import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getSessionUser, isStaff } from "@/lib/api-auth";
import { slugify } from "@/lib/utils";

export async function GET() {
  const scholarships = await prisma.scholarship.findMany({
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json({ scholarships });
}

const schema = z.object({
  title: z.string().min(2).max(160),
  provider: z.string().max(120).optional(),
  amount: z.string().max(60).optional(),
  country: z.string().max(80).optional(),
  level: z.string().max(80).optional(),
  description: z.string().max(2000).optional(),
  eligibility: z.string().max(2000).optional(),
  link: z.string().url().optional().or(z.literal("")),
  deadline: z.string().optional().or(z.literal("")),
});

export async function POST(req: Request) {
  const user = await getSessionUser();
  if (!user || !isStaff(user.role)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const body = await req.json().catch(() => null);
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid input" }, { status: 400 });
  }
  const d = parsed.data;
  const scholarship = await prisma.scholarship.create({
    data: {
      title: d.title,
      slug: `${slugify(d.title)}-${Date.now().toString(36)}`,
      provider: d.provider,
      amount: d.amount,
      country: d.country,
      level: d.level,
      description: d.description,
      eligibility: d.eligibility,
      link: d.link || null,
      deadline: d.deadline ? new Date(d.deadline) : null,
    },
  });
  return NextResponse.json({ scholarship }, { status: 201 });
}

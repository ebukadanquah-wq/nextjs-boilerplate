import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUser, isStaff } from "@/lib/api-auth";
import { universitySchema } from "@/lib/validations";
import { slugify } from "@/lib/utils";
import type { Prisma } from "@prisma/client";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const q = searchParams.get("q")?.trim();
  const countryId = searchParams.get("country")?.trim();
  const scholarships = searchParams.get("scholarships") === "true";

  const where: Prisma.UniversityWhereInput = {};
  if (q) {
    where.OR = [
      { name: { contains: q, mode: "insensitive" } },
      { city: { contains: q, mode: "insensitive" } },
    ];
  }
  if (countryId) where.countryId = countryId;
  if (scholarships) where.scholarshipsAvailable = true;

  try {
    const universities = await prisma.university.findMany({
      where,
      include: { country: true },
      orderBy: [{ featured: "desc" }, { ranking: "asc" }],
      take: 60,
    });
    return NextResponse.json({ universities });
  } catch {
    return NextResponse.json({ universities: [] });
  }
}

export async function POST(req: Request) {
  const user = await getSessionUser();
  if (!user || !isStaff(user.role)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const body = await req.json().catch(() => null);
  const parsed = universitySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid input" },
      { status: 400 },
    );
  }

  const d = parsed.data;
  const university = await prisma.university.create({
    data: {
      name: d.name,
      slug: slugify(d.name),
      countryId: d.countryId || null,
      city: d.city || null,
      logo: d.logo || null,
      description: d.description || null,
      programs: d.programs,
      tuition: d.tuition ?? null,
      currency: d.currency,
      deadline: d.deadline ? new Date(d.deadline) : null,
      scholarshipsAvailable: d.scholarshipsAvailable,
      requirements: d.requirements,
      website: d.website || null,
      ranking: d.ranking ?? null,
      featured: d.featured,
    },
  });

  return NextResponse.json({ university }, { status: 201 });
}

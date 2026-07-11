import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUser, isStaff } from "@/lib/api-auth";
import { universitySchema } from "@/lib/validations";
import { slugify } from "@/lib/utils";

type Ctx = { params: Promise<{ id: string }> };

export async function PATCH(req: Request, { params }: Ctx) {
  const { id } = await params;
  const user = await getSessionUser();
  if (!user || !isStaff(user.role)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const body = await req.json().catch(() => null);
  const parsed = universitySchema.partial().safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid input" }, { status: 400 });
  }

  const d = parsed.data;
  const university = await prisma.university.update({
    where: { id },
    data: {
      ...(d.name ? { name: d.name, slug: slugify(d.name) } : {}),
      ...(d.countryId !== undefined ? { countryId: d.countryId || null } : {}),
      ...(d.city !== undefined ? { city: d.city || null } : {}),
      ...(d.logo !== undefined ? { logo: d.logo || null } : {}),
      ...(d.description !== undefined
        ? { description: d.description || null }
        : {}),
      ...(d.programs ? { programs: d.programs } : {}),
      ...(d.tuition !== undefined ? { tuition: d.tuition ?? null } : {}),
      ...(d.currency ? { currency: d.currency } : {}),
      ...(d.deadline !== undefined
        ? { deadline: d.deadline ? new Date(d.deadline) : null }
        : {}),
      ...(d.scholarshipsAvailable !== undefined
        ? { scholarshipsAvailable: d.scholarshipsAvailable }
        : {}),
      ...(d.requirements ? { requirements: d.requirements } : {}),
      ...(d.website !== undefined ? { website: d.website || null } : {}),
      ...(d.ranking !== undefined ? { ranking: d.ranking ?? null } : {}),
      ...(d.featured !== undefined ? { featured: d.featured } : {}),
    },
  });

  return NextResponse.json({ university });
}

export async function DELETE(_req: Request, { params }: Ctx) {
  const { id } = await params;
  const user = await getSessionUser();
  if (!user || !isStaff(user.role)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  await prisma.university.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}

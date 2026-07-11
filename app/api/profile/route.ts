import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/api-auth";
import { profileSchema } from "@/lib/validations";

export async function GET() {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const dbUser = await prisma.user.findUnique({
    where: { id: user.id },
    include: { profile: true },
  });
  return NextResponse.json({ user: dbUser });
}

export async function PUT(req: Request) {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json().catch(() => null);
  const parsed = profileSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid input" },
      { status: 400 },
    );
  }

  const d = parsed.data;
  if (d.name) {
    await prisma.user.update({ where: { id: user.id }, data: { name: d.name } });
  }

  const profileData = {
    phone: d.phone || null,
    dateOfBirth: d.dateOfBirth ? new Date(d.dateOfBirth) : null,
    nationality: d.nationality || null,
    gender: d.gender || null,
    address: d.address || null,
    city: d.city || null,
    country: d.country || null,
    bio: d.bio || null,
    educationLevel: d.educationLevel || null,
    gpa: d.gpa || null,
    intendedIntake: d.intendedIntake || null,
  };

  const profile = await prisma.studentProfile.upsert({
    where: { userId: user.id },
    update: profileData,
    create: { userId: user.id, ...profileData },
  });

  return NextResponse.json({ profile });
}

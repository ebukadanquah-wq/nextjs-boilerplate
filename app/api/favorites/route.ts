import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/api-auth";

export async function GET() {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const favorites = await prisma.favoriteUniversity.findMany({
    where: { userId: user.id },
    select: { universityId: true },
  });
  return NextResponse.json({ favorites: favorites.map((f) => f.universityId) });
}

// Toggle a favorite university for the current user.
export async function POST(req: Request) {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json().catch(() => null);
  const parsed = z.object({ universityId: z.string().min(1) }).safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid input" }, { status: 400 });
  }

  const existing = await prisma.favoriteUniversity.findUnique({
    where: {
      userId_universityId: {
        userId: user.id,
        universityId: parsed.data.universityId,
      },
    },
  });

  if (existing) {
    await prisma.favoriteUniversity.delete({ where: { id: existing.id } });
    return NextResponse.json({ favorited: false });
  }

  await prisma.favoriteUniversity.create({
    data: { userId: user.id, universityId: parsed.data.universityId },
  });
  return NextResponse.json({ favorited: true });
}

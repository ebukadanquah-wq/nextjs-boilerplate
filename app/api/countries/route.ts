import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getSessionUser, isStaff } from "@/lib/api-auth";

export async function GET() {
  const countries = await prisma.country.findMany({
    orderBy: { name: "asc" },
    include: { _count: { select: { universities: true } } },
  });
  return NextResponse.json({ countries });
}

const schema = z.object({
  name: z.string().min(2).max(80),
  code: z.string().min(2).max(3),
  flag: z.string().max(8).optional(),
  visaSuccess: z.coerce.number().int().min(0).max(100).optional(),
  description: z.string().max(1000).optional(),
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
  const country = await prisma.country.create({
    data: {
      name: parsed.data.name,
      code: parsed.data.code.toUpperCase(),
      flag: parsed.data.flag,
      visaSuccess: parsed.data.visaSuccess,
      description: parsed.data.description,
    },
  });
  return NextResponse.json({ country }, { status: 201 });
}

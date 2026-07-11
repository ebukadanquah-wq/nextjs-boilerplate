import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getSessionUser, isStaff } from "@/lib/api-auth";

type Ctx = { params: Promise<{ id: string }> };

const reviewSchema = z.object({
  status: z.enum(["PENDING", "APPROVED", "REJECTED"]),
  reviewNote: z.string().max(500).optional(),
});

export async function PATCH(req: Request, { params }: Ctx) {
  const { id } = await params;
  const user = await getSessionUser();
  if (!user || !isStaff(user.role)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const body = await req.json().catch(() => null);
  const parsed = reviewSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid input" }, { status: 400 });
  }

  const document = await prisma.document.update({
    where: { id },
    data: { status: parsed.data.status, reviewNote: parsed.data.reviewNote },
  });

  await prisma.notification.create({
    data: {
      userId: document.userId,
      type: "DOCUMENT",
      title: `Document ${parsed.data.status.toLowerCase()}`,
      message: `Your ${document.type.replace(/_/g, " ").toLowerCase()} was ${parsed.data.status.toLowerCase()}.`,
      link: "/dashboard/documents",
    },
  });

  return NextResponse.json({ document });
}

export async function DELETE(_req: Request, { params }: Ctx) {
  const { id } = await params;
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const document = await prisma.document.findUnique({ where: { id } });
  if (!document) return NextResponse.json({ error: "Not found" }, { status: 404 });
  if (document.userId !== user.id && !isStaff(user.role)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  await prisma.document.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}

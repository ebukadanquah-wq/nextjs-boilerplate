import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getSessionUser, isStaff } from "@/lib/api-auth";
import { APPLICATION_STAGES } from "@/lib/constants";

type Ctx = { params: Promise<{ id: string }> };

const updateSchema = z.object({
  stage: z.enum(APPLICATION_STAGES).optional(),
  program: z.string().max(120).optional(),
  intake: z.string().max(40).optional(),
  notes: z.string().max(2000).optional(),
});

export async function PATCH(req: Request, { params }: Ctx) {
  const { id } = await params;
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const application = await prisma.application.findUnique({ where: { id } });
  if (!application) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const owner = application.userId === user.id;
  if (!owner && !isStaff(user.role)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const body = await req.json().catch(() => null);
  const parsed = updateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid input" }, { status: 400 });
  }

  const submitting =
    parsed.data.stage === "SUBMITTED" && application.stage === "DRAFT";

  const updated = await prisma.application.update({
    where: { id },
    data: {
      ...parsed.data,
      ...(submitting ? { submittedAt: new Date() } : {}),
    },
  });

  if (parsed.data.stage && parsed.data.stage !== application.stage) {
    await prisma.notification.create({
      data: {
        userId: application.userId,
        type: "APPLICATION",
        title: "Application updated",
        message: `Your application is now: ${parsed.data.stage.replace(/_/g, " ")}.`,
        link: "/dashboard/applications",
      },
    });
  }

  return NextResponse.json({ application: updated });
}

export async function DELETE(_req: Request, { params }: Ctx) {
  const { id } = await params;
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const application = await prisma.application.findUnique({ where: { id } });
  if (!application) return NextResponse.json({ error: "Not found" }, { status: 404 });
  if (application.userId !== user.id && !isStaff(user.role)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  await prisma.application.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}

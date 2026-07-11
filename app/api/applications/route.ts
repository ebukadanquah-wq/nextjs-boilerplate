import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/api-auth";
import { applicationSchema } from "@/lib/validations";

export async function GET() {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const applications = await prisma.application.findMany({
    where: { userId: user.id },
    include: { university: true, documents: true },
    orderBy: { updatedAt: "desc" },
  });
  return NextResponse.json({ applications });
}

export async function POST(req: Request) {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json().catch(() => null);
  const parsed = applicationSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid input" },
      { status: 400 },
    );
  }

  const application = await prisma.application.create({
    data: {
      userId: user.id,
      universityId: parsed.data.universityId,
      program: parsed.data.program || null,
      intake: parsed.data.intake || null,
      notes: parsed.data.notes || null,
    },
  });

  await prisma.notification.create({
    data: {
      userId: user.id,
      type: "APPLICATION",
      title: "Application created",
      message: "Your new application has been created as a draft.",
      link: "/dashboard/applications",
    },
  });

  return NextResponse.json({ application }, { status: 201 });
}

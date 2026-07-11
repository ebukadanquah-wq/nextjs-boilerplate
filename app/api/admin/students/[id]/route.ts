import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/api-auth";

type Ctx = { params: Promise<{ id: string }> };

const schema = z.object({ role: z.enum(["ADMIN", "STAFF", "STUDENT"]) });

// Only ADMIN can change roles.
export async function PATCH(req: Request, { params }: Ctx) {
  const { id } = await params;
  const user = await getSessionUser();
  if (!user || user.role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const body = await req.json().catch(() => null);
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid input" }, { status: 400 });
  }
  const updated = await prisma.user.update({
    where: { id },
    data: { role: parsed.data.role },
    select: { id: true, role: true },
  });
  await prisma.auditLog.create({
    data: {
      userId: user.id,
      action: "UPDATE_ROLE",
      entity: "User",
      entityId: id,
      metadata: JSON.stringify({ role: parsed.data.role }),
    },
  });
  return NextResponse.json({ user: updated });
}

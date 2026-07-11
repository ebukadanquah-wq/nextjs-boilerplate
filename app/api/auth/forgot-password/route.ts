import { NextResponse } from "next/server";
import crypto from "crypto";
import { prisma } from "@/lib/prisma";
import { forgotPasswordSchema } from "@/lib/validations";
import { sendEmail, resetPasswordEmail } from "@/lib/email";
import { rateLimit, clientKey } from "@/lib/rate-limit";
import { SITE } from "@/lib/constants";

export async function POST(req: Request) {
  const limit = rateLimit(clientKey(req, "forgot"), 5, 60_000);
  if (!limit.success) {
    return NextResponse.json({ error: "Too many requests." }, { status: 429 });
  }

  const body = await req.json().catch(() => null);
  const parsed = forgotPasswordSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid email" }, { status: 400 });
  }

  const user = await prisma.user.findUnique({
    where: { email: parsed.data.email },
  });

  // Always respond ok to avoid leaking which emails exist.
  if (user) {
    const token = crypto.randomBytes(32).toString("hex");
    await prisma.user.update({
      where: { id: user.id },
      data: {
        resetToken: token,
        resetTokenExpiry: new Date(Date.now() + 1000 * 60 * 60),
      },
    });
    const link = `${SITE.url}/reset-password?token=${token}`;
    await sendEmail({
      to: user.email,
      subject: "Reset your DQ-ENROLL password",
      html: resetPasswordEmail(link),
    });
  }

  return NextResponse.json({ ok: true });
}

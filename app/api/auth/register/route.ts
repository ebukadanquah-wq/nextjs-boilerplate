import { NextResponse } from "next/server";
import crypto from "crypto";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { registerSchema } from "@/lib/validations";
import { sendEmail, verificationEmail } from "@/lib/email";
import { rateLimit, clientKey } from "@/lib/rate-limit";
import { SITE } from "@/lib/constants";

export async function POST(req: Request) {
  const limit = rateLimit(clientKey(req, "register"), 5, 60_000);
  if (!limit.success) {
    return NextResponse.json(
      { error: "Too many requests. Please try again later." },
      { status: 429 },
    );
  }

  const body = await req.json().catch(() => null);
  const parsed = registerSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid input" },
      { status: 400 },
    );
  }

  const { name, email, password } = parsed.data;

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    return NextResponse.json(
      { error: "An account with this email already exists." },
      { status: 409 },
    );
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const user = await prisma.user.create({
    data: { name, email, hashedPassword, role: "STUDENT" },
  });

  // Email verification token
  const token = crypto.randomBytes(32).toString("hex");
  await prisma.verificationToken.create({
    data: {
      identifier: email,
      token,
      expires: new Date(Date.now() + 1000 * 60 * 60 * 24),
    },
  });

  const link = `${SITE.url}/verify-email?token=${token}&email=${encodeURIComponent(email)}`;
  await sendEmail({
    to: email,
    subject: "Verify your DQ-ENROLL account",
    html: verificationEmail(link),
  });

  return NextResponse.json({
    ok: true,
    userId: user.id,
    // Surfaced only in dev to make manual verification easy without email.
    devVerifyLink: process.env.NODE_ENV !== "production" ? link : undefined,
  });
}

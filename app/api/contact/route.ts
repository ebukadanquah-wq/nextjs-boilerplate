import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/validations";
import { sendEmail, contactNotificationEmail } from "@/lib/email";
import { rateLimit, clientKey } from "@/lib/rate-limit";

export async function POST(req: Request) {
  const limit = rateLimit(clientKey(req, "contact"), 5, 60_000);
  if (!limit.success) {
    return NextResponse.json({ error: "Too many requests." }, { status: 429 });
  }

  const body = await req.json().catch(() => null);
  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid input" },
      { status: 400 },
    );
  }

  const inbox =
    process.env.CONTACT_INBOX || process.env.EMAIL_FROM || "hello@dq-enroll.com";

  await sendEmail({
    to: inbox,
    subject: `[Contact] ${parsed.data.subject}`,
    html: contactNotificationEmail(parsed.data),
  });

  return NextResponse.json({ ok: true });
}

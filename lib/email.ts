import { Resend } from "resend";
import { SITE } from "./constants";

const apiKey = process.env.RESEND_API_KEY;
const from = process.env.EMAIL_FROM || "DQ-ENROLL <onboarding@resend.dev>";

const resend = apiKey ? new Resend(apiKey) : null;

type SendArgs = {
  to: string;
  subject: string;
  html: string;
};

// Sends an email via Resend when configured, otherwise logs to the console
// so local development works without an API key.
export async function sendEmail({ to, subject, html }: SendArgs) {
  if (!resend) {
    console.info(
      `[email] RESEND_API_KEY not set — would send "${subject}" to ${to}`,
    );
    return { skipped: true };
  }
  const { error } = await resend.emails.send({ from, to, subject, html });
  if (error) {
    console.error("[email] send failed:", error);
    throw new Error("Failed to send email");
  }
  return { skipped: false };
}

function layout(title: string, body: string) {
  return `
  <div style="font-family:Arial,sans-serif;max-width:560px;margin:0 auto;padding:24px;background:#0a0a0a;color:#f5f5f5;border-radius:16px">
    <h1 style="color:#d4af37;margin:0 0 16px">${SITE.name}</h1>
    <h2 style="margin:0 0 12px">${title}</h2>
    ${body}
    <hr style="border:none;border-top:1px solid #333;margin:24px 0" />
    <p style="font-size:12px;color:#888">${SITE.name} — ${SITE.tagline}</p>
  </div>`;
}

export function verificationEmail(link: string) {
  return layout(
    "Verify your email",
    `<p>Welcome! Confirm your email address to activate your account.</p>
     <p><a href="${link}" style="display:inline-block;background:#d4af37;color:#0a0a0a;padding:12px 20px;border-radius:9999px;text-decoration:none;font-weight:600">Verify Email</a></p>
     <p style="font-size:13px;color:#aaa">Or paste this link into your browser: ${link}</p>`,
  );
}

export function resetPasswordEmail(link: string) {
  return layout(
    "Reset your password",
    `<p>We received a request to reset your password.</p>
     <p><a href="${link}" style="display:inline-block;background:#d4af37;color:#0a0a0a;padding:12px 20px;border-radius:9999px;text-decoration:none;font-weight:600">Reset Password</a></p>
     <p style="font-size:13px;color:#aaa">If you didn't request this, you can safely ignore this email.</p>`,
  );
}

export function contactNotificationEmail(data: {
  name: string;
  email: string;
  subject: string;
  message: string;
}) {
  return layout(
    "New contact message",
    `<p><strong>From:</strong> ${data.name} (${data.email})</p>
     <p><strong>Subject:</strong> ${data.subject}</p>
     <p>${data.message}</p>`,
  );
}

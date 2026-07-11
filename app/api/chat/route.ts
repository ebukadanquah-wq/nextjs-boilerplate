import { NextResponse } from "next/server";
import { chatSchema } from "@/lib/validations";
import { scriptedAnswer } from "@/lib/faq";
import { rateLimit, clientKey } from "@/lib/rate-limit";

const AI_KEY = process.env.AI_API_KEY;
const AI_BASE = process.env.AI_API_BASE_URL || "https://api.openai.com/v1";
const AI_MODEL = process.env.AI_MODEL || "gpt-4o-mini";

const SYSTEM_PROMPT =
  "You are the DQ-ENROLL assistant, an AI university-enrollment advisor. " +
  "Help students with admissions, visas, scholarships, requirements, courses, " +
  "deadlines, pricing and contacting the team. Be concise, friendly and accurate. " +
  "If unsure, suggest contacting an advisor.";

export async function POST(req: Request) {
  const limit = rateLimit(clientKey(req, "chat"), 20, 60_000);
  if (!limit.success) {
    return NextResponse.json(
      { reply: "You're sending messages too quickly. Please slow down." },
      { status: 429 },
    );
  }

  const body = await req.json().catch(() => null);
  const parsed = chatSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid input" }, { status: 400 });
  }

  const { message, history = [] } = parsed.data;

  // Use an LLM when configured; otherwise fall back to scripted FAQ answers.
  if (AI_KEY) {
    try {
      const res = await fetch(`${AI_BASE}/chat/completions`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${AI_KEY}`,
        },
        body: JSON.stringify({
          model: AI_MODEL,
          messages: [
            { role: "system", content: SYSTEM_PROMPT },
            ...history,
            { role: "user", content: message },
          ],
          temperature: 0.4,
          max_tokens: 400,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        const reply = data.choices?.[0]?.message?.content?.trim();
        if (reply) return NextResponse.json({ reply, source: "llm" });
      }
    } catch {
      // fall through to scripted answer
    }
  }

  return NextResponse.json({
    reply: scriptedAnswer(message),
    source: "scripted",
  });
}

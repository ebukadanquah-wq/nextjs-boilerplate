// Scripted FAQ fallback for the AI chat assistant. Used when no LLM key is
// configured. Matches keywords to canned answers covering admissions, visa,
// scholarships, requirements, courses, deadlines, pricing and contact.

import { SITE } from "./constants";

type Rule = { keywords: string[]; answer: string };

const RULES: Rule[] = [
  {
    keywords: ["admission", "apply", "application", "how do i start", "enroll"],
    answer:
      "To start, create a free account and open the Applications tab in your dashboard. Pick a university, choose a program, upload your documents, and we'll guide you through each stage from Draft to Offer Received.",
  },
  {
    keywords: ["visa", "immigration", "permit"],
    answer:
      "We provide full visa support with a 98% success rate. Once you receive an offer, your application moves to the Visa Processing stage and an advisor helps you prepare and submit your visa documents.",
  },
  {
    keywords: ["scholarship", "funding", "grant", "financial aid"],
    answer:
      "Yes! Browse the Scholarships page to see awards you may qualify for. Many partner universities offer scholarships — filter by country and level, and apply before the deadline.",
  },
  {
    keywords: ["requirement", "document", "documents", "need", "transcript", "passport"],
    answer:
      "Common requirements include a passport, academic transcripts, WAEC/NECO results, a degree certificate (postgrad), CV, recommendation letters, a personal statement, English test results and a birth certificate. Upload them in the Documents tab.",
  },
  {
    keywords: ["course", "program", "programme", "study", "major", "degree"],
    answer:
      "We support a wide range of programs across engineering, business, medicine, computer science, law and more. Browse universities in the dashboard to see available programs and entry requirements.",
  },
  {
    keywords: ["deadline", "when", "date", "intake"],
    answer:
      "Deadlines vary by university and intake (Fall, Winter, Spring). Each university listing shows its deadline, and your dashboard reminds you before important dates.",
  },
  {
    keywords: ["price", "cost", "fee", "pricing", "how much", "pay"],
    answer:
      "Getting started and your first consultation are free. Premium application and visa packages are available — contact our team for a tailored quote.",
  },
  {
    keywords: ["contact", "talk", "advisor", "human", "phone", "email", "whatsapp"],
    answer: `You can reach us anytime at ${SITE.email} or ${SITE.phone} (WhatsApp available). Visit the Contact page to send us a message directly.`,
  },
  {
    keywords: ["country", "countries", "destination", "where"],
    answer:
      "We support study destinations including the US, Canada, Germany, UK, Australia, New Zealand and Ireland — with more added regularly.",
  },
];

const GREETING =
  "Hi! I'm the DQ-ENROLL assistant. Ask me about admissions, visas, scholarships, requirements, courses, deadlines, pricing or how to contact us.";

const FALLBACK =
  "I'm not sure about that yet, but our advisors can help. Ask me about admissions, visas, scholarships, requirements, courses, deadlines or pricing — or reach us on the Contact page.";

export function scriptedAnswer(message: string): string {
  const text = message.toLowerCase().trim();
  if (/^(hi|hello|hey|good (morning|afternoon|evening))/.test(text)) {
    return GREETING;
  }
  for (const rule of RULES) {
    if (rule.keywords.some((k) => text.includes(k))) {
      return rule.answer;
    }
  }
  return FALLBACK;
}

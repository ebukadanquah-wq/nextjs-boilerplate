export const SITE = {
  name: "DQ-BUKADEZZ ENTERPRISE",
  tagline: "Study Abroad Without Stress",
  description:
    "DQ-ENROLL is an AI-powered university enrollment platform that helps students study abroad — from choosing a university to securing a visa.",
  url: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
  email: "dqbukadezzenterprise@gmail.com",
  phone: "+97158 819 4103  +44 7769 377687
",
  whatsapp: "+2347070208151",
  address: "NUMBER ONE OLD ONITSHA ROAD BEHIND WATER RESERVOIR ENUGU",
  mapEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31710.9!2d3.379!3d6.524!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zTGFnb3M!5e0!3m2!1sen!2sng!4v1700000000000",
};

export const STATS = [
  { label: "Students Helped", value: 500, suffix: "+" },
  { label: "Partner Universities", value: 35, suffix: "+" },
  { label: "Countries", value: 12, suffix: "+" },
  { label: "Visa Success Rate", value: 98, suffix: "%" },
];

export const DESTINATIONS = [
  { name: "United States", code: "US", flag: "🇺🇸" },
  { name: "Canada", code: "CA", flag: "🇨🇦" },
  { name: "Germany", code: "DE", flag: "🇩🇪" },
  { name: "United Kingdom", code: "GB", flag: "🇬🇧" },
  { name: "Australia", code: "AU", flag: "🇦🇺" },
  { name: "New Zealand", code: "NZ", flag: "🇳🇿" },
  { name: "Ireland", code: "IE", flag: "🇮🇪" },
];

export const SERVICES = [
  {
    title: "University Matching",
    description:
      "AI-driven recommendations that match your profile to the right universities and programs.",
    icon: "GraduationCap",
  },
  {
    title: "Application Management",
    description:
      "Track every application stage from draft to offer in one organized dashboard.",
    icon: "ClipboardList",
  },
  {
    title: "Document Handling",
    description:
      "Securely upload, review and manage all required documents in one place.",
    icon: "FileText",
  },
  {
    title: "Scholarship Search",
    description:
      "Discover scholarships you qualify for and never miss a deadline.",
    icon: "Award",
  },
  {
    title: "Visa Support",
    description:
      "Expert guidance through the visa process with a 98% success rate.",
    icon: "Plane",
  },
  {
    title: "Free Consultation",
    description:
      "Talk to an advisor who guides you through every step, at no cost.",
    icon: "MessageCircle",
  },
];

export const WHY_CHOOSE = [
  {
    title: "AI-Powered Guidance",
    description:
      "Smart recommendations tailored to your grades, budget and goals.",
    icon: "Sparkles",
  },
  {
    title: "End-to-End Support",
    description: "From first application to arrival abroad, we handle it all.",
    icon: "LifeBuoy",
  },
  {
    title: "Trusted Partners",
    description: "Direct relationships with 35+ universities across 12 countries.",
    icon: "ShieldCheck",
  },
  {
    title: "Proven Results",
    description: "98% visa success and hundreds of students placed abroad.",
    icon: "TrendingUp",
  },
];

export const FAQS = [
  {
    q: "How much does DQ-ENROLL cost?",
    a: "Getting started and your first consultation are completely free. Premium application and visa support packages are available — contact us for details.",
  },
  {
    q: "Which countries can I apply to?",
    a: "We support applications to the US, Canada, Germany, UK, Australia, New Zealand and Ireland, with more countries added regularly.",
  },
  {
    q: "Do you help with scholarships?",
    a: "Yes. Our platform surfaces scholarships you qualify for and our advisors help you apply before deadlines.",
  },
  {
    q: "What documents do I need?",
    a: "Typically a passport, academic transcripts, WAEC/NECO results, a degree certificate (for postgrad), CV, recommendation letters, a personal statement, English test results and a birth certificate.",
  },
  {
    q: "What is the visa success rate?",
    a: "Our students enjoy a 98% visa success rate thanks to careful preparation and expert review.",
  },
  {
    q: "How long does the process take?",
    a: "It varies by country and intake, but most students complete applications within 4–8 weeks and receive offers shortly after.",
  },
];

export const DOCUMENT_TYPES = [
  { value: "PASSPORT", label: "Passport" },
  { value: "WAEC_NECO", label: "WAEC / NECO Result" },
  { value: "TRANSCRIPT", label: "Academic Transcript" },
  { value: "DEGREE", label: "Degree Certificate" },
  { value: "CV", label: "CV / Résumé" },
  { value: "RECOMMENDATION_LETTER", label: "Recommendation Letter" },
  { value: "PERSONAL_STATEMENT", label: "Personal Statement" },
  { value: "ENGLISH_TEST", label: "English Test (IELTS/TOEFL)" },
  { value: "BIRTH_CERTIFICATE", label: "Birth Certificate" },
  { value: "OTHER", label: "Other" },
] as const;

export const APPLICATION_STAGES = [
  "DRAFT",
  "SUBMITTED",
  "UNDER_REVIEW",
  "UNIVERSITY_REVIEW",
  "OFFER_RECEIVED",
  "VISA_PROCESSING",
  "COMPLETED",
] as const;

export const STAGE_LABELS: Record<string, string> = {
  DRAFT: "Draft",
  SUBMITTED: "Submitted",
  UNDER_REVIEW: "Under Review",
  UNIVERSITY_REVIEW: "University Review",
  OFFER_RECEIVED: "Offer Received",
  VISA_PROCESSING: "Visa Processing",
  COMPLETED: "Completed",
};

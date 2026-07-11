/**
 * Central content + contact configuration for the DQ-ENROLL landing page.
 * Editing copy here keeps section components lean and consistent.
 */

export const CONTACT = {
  phone: "+234 800 000 0000",
  phoneHref: "tel:+2348000000000",
  whatsapp: "+234 800 000 0000",
  whatsappHref: "https://wa.me/2348000000000",
  email: "hello@dq-enroll.com",
  emailHref: "mailto:hello@dq-enroll.com",
  address: "12 Admiralty Way, Lekki Phase 1, Lagos, Nigeria",
} as const;

export const NAV_LINKS = [
  { label: "Why Us", href: "#why-us" },
  { label: "Services", href: "#services" },
  { label: "Destinations", href: "#destinations" },
  { label: "Universities", href: "#universities" },
  { label: "Scholarships", href: "#scholarships" },
  { label: "Success", href: "#success" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
] as const;

export const STATS = [
  { value: 500, suffix: "+", label: "Students Enrolled" },
  { value: 35, suffix: "+", label: "Partner Universities" },
  { value: 12, suffix: "+", label: "Countries" },
  { value: 98, suffix: "%", label: "Visa Success" },
] as const;

export const WHY_CHOOSE = [
  {
    title: "Personalized Guidance",
    description:
      "A dedicated advisor supports you at every stage — from choosing the right course to landing at your campus.",
    icon: "compass",
  },
  {
    title: "End-to-End Support",
    description:
      "Applications, statements of purpose, visa documentation and interview prep — all handled under one roof.",
    icon: "layers",
  },
  {
    title: "98% Visa Success",
    description:
      "Our proven, detail-obsessed process gives students one of the highest visa approval rates in the industry.",
    icon: "shield",
  },
  {
    title: "Global University Network",
    description:
      "Direct relationships with 35+ partner universities across 12+ countries open doors that are hard to open alone.",
    icon: "globe",
  },
  {
    title: "Scholarship Experts",
    description:
      "We match your profile to funding opportunities and help you craft applications that win scholarships.",
    icon: "award",
  },
  {
    title: "Transparent & Honest",
    description:
      "Clear timelines, honest advice and no hidden fees. You always know exactly where your application stands.",
    icon: "heart",
  },
] as const;

export const SERVICES = [
  {
    title: "University Admissions",
    description:
      "Course selection, shortlisting and applications tailored to your goals, budget and academic profile.",
  },
  {
    title: "Visa & Immigration",
    description:
      "Document checklists, financial evidence guidance and mock interviews to maximise your approval odds.",
  },
  {
    title: "Scholarships & Funding",
    description:
      "Identify and apply for merit, need-based and country-specific scholarships to reduce your costs.",
  },
  {
    title: "Test Preparation",
    description:
      "IELTS, TOEFL, GRE, GMAT and SAT coaching with resources and strategy sessions from expert tutors.",
  },
  {
    title: "SOP & Essay Review",
    description:
      "Compelling statements of purpose and essays, reviewed line-by-line to make your story stand out.",
  },
  {
    title: "Pre-Departure Support",
    description:
      "Accommodation, travel, banking and settling-in guidance so you arrive confident and prepared.",
  },
] as const;

export const DESTINATIONS = [
  { country: "United States", flag: "🇺🇸", note: "Ivy League & top research universities" },
  { country: "Canada", flag: "🇨🇦", note: "Post-study work & PR pathways" },
  { country: "Germany", flag: "🇩🇪", note: "Low & no-tuition public universities" },
  { country: "United Kingdom", flag: "🇬🇧", note: "World-renowned 1-year master's" },
  { country: "Australia", flag: "🇦🇺", note: "High quality of life & work rights" },
  { country: "New Zealand", flag: "🇳🇿", note: "Affordable, welcoming & scenic" },
  { country: "Ireland", flag: "🇮🇪", note: "Tech & pharma industry hub" },
] as const;

export const UNIVERSITIES = [
  "Harvard University",
  "University of Toronto",
  "Technical University of Munich",
  "University of Oxford",
  "University of Melbourne",
  "University of Auckland",
  "Trinity College Dublin",
  "Stanford University",
  "McGill University",
  "Imperial College London",
  "University of Sydney",
  "Heidelberg University",
] as const;

export const SCHOLARSHIPS = [
  {
    title: "Merit-Based Scholarships",
    description:
      "Up to 100% tuition waivers for students with strong academic records and test scores.",
    tag: "Up to 100%",
  },
  {
    title: "Need-Based Grants",
    description:
      "Financial-aid packages that make world-class education attainable regardless of background.",
    tag: "Flexible",
  },
  {
    title: "Country-Specific Awards",
    description:
      "DAAD, Chevening, Commonwealth and more — we match you to the programs you qualify for.",
    tag: "Global",
  },
] as const;

export const SUCCESS_STORIES = [
  {
    name: "Amara Okafor",
    outcome: "Full scholarship, University of Toronto",
    quote:
      "DQ-ENROLL turned my dream into an acceptance letter — with funding I never thought possible.",
    initials: "AO",
  },
  {
    name: "Daniel Mensah",
    outcome: "MSc Computer Science, TU Munich",
    quote:
      "From SOP to visa interview, their team was with me every step. Approved on the first try.",
    initials: "DM",
  },
  {
    name: "Zainab Bello",
    outcome: "MBA, London Business School",
    quote:
      "The scholarship guidance alone saved me over £20,000. Genuinely life-changing support.",
    initials: "ZB",
  },
] as const;

export const TESTIMONIALS = [
  {
    name: "Chidi Eze",
    role: "Parent",
    quote:
      "Professional, patient and always reachable. They treated my son's application like their own.",
    initials: "CE",
  },
  {
    name: "Fatima Yusuf",
    role: "Student — Australia",
    quote:
      "I was overwhelmed until DQ-ENROLL gave me a clear plan. Now I'm studying in Melbourne!",
    initials: "FY",
  },
  {
    name: "Kwame Asante",
    role: "Student — Canada",
    quote:
      "Their visa preparation was incredibly thorough. Every question at the embassy was one we'd rehearsed.",
    initials: "KA",
  },
  {
    name: "Grace Adeyemi",
    role: "Student — UK",
    quote:
      "Honest advice, zero pressure, and results. I recommend DQ-ENROLL to everyone I know.",
    initials: "GA",
  },
] as const;

export const FAQS = [
  {
    q: "How much does DQ-ENROLL charge for its services?",
    a: "We offer a free initial consultation. Our packages are transparent and tailored to the level of support you need — we'll walk you through pricing before you commit to anything.",
  },
  {
    q: "Which countries can you help me apply to?",
    a: "We support applications to the US, Canada, Germany, UK, Australia, New Zealand, Ireland and more across our network of 12+ countries and 35+ partner universities.",
  },
  {
    q: "Do you guarantee a visa or admission?",
    a: "No ethical consultancy can guarantee outcomes, but our detail-focused process delivers a 98% visa success rate. We maximise your chances and are honest about your prospects.",
  },
  {
    q: "How long does the whole process take?",
    a: "Timelines vary by destination and intake, but most students complete applications in 2–4 months. We recommend starting 6–12 months before your intended intake.",
  },
  {
    q: "Can you help me find scholarships?",
    a: "Absolutely. Scholarship matching and application support is one of our core services — many of our students secure partial or full funding.",
  },
  {
    q: "I've already started my application. Can you still help?",
    a: "Yes. We regularly step in mid-process to strengthen applications, fix documentation gaps and prepare students for visa interviews.",
  },
] as const;

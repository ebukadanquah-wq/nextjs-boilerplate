// Server-side data helpers with graceful fallback to static content when the
// database is unavailable (build time, previews without a DB, etc.).
import { prisma } from "./prisma";
import {
  FALLBACK_UNIVERSITIES,
  FALLBACK_SCHOLARSHIPS,
  FALLBACK_TESTIMONIALS,
} from "./fallback-data";

export async function getFeaturedUniversities() {
  try {
    const unis = await prisma.university.findMany({
      where: { featured: true },
      include: { country: true },
      take: 6,
      orderBy: { ranking: "asc" },
    });
    if (unis.length === 0) return FALLBACK_UNIVERSITIES;
    return unis.map((u) => ({
      id: u.id,
      name: u.name,
      slug: u.slug,
      city: u.city,
      countryName: u.country?.name ?? null,
      logo: u.logo,
      tuition: u.tuition,
      currency: u.currency,
      scholarshipsAvailable: u.scholarshipsAvailable,
      programs: u.programs,
      ranking: u.ranking,
      featured: u.featured,
    }));
  } catch {
    return FALLBACK_UNIVERSITIES;
  }
}

export async function getScholarshipsPreview() {
  try {
    const items = await prisma.scholarship.findMany({ take: 3 });
    if (items.length === 0) return FALLBACK_SCHOLARSHIPS;
    return items.map((s) => ({
      id: s.id,
      title: s.title,
      slug: s.slug,
      provider: s.provider,
      amount: s.amount,
      country: s.country,
      level: s.level,
      description: s.description,
    }));
  } catch {
    return FALLBACK_SCHOLARSHIPS;
  }
}

export async function getTestimonials() {
  try {
    const items = await prisma.testimonial.findMany({
      where: { featured: true },
      take: 6,
    });
    if (items.length === 0) return FALLBACK_TESTIMONIALS;
    return items.map((t) => ({
      id: t.id,
      name: t.name,
      role: t.role,
      country: t.country,
      avatar: t.avatar,
      quote: t.quote,
      rating: t.rating,
    }));
  } catch {
    return FALLBACK_TESTIMONIALS;
  }
}

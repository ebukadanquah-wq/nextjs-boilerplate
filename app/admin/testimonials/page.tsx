import { prisma } from "@/lib/prisma";
import { TestimonialsAdmin } from "./testimonials-admin";

export const dynamic = "force-dynamic";

export default async function AdminTestimonialsPage() {
  const testimonials = await prisma.testimonial.findMany({
    orderBy: { createdAt: "desc" },
  });
  return (
    <TestimonialsAdmin
      testimonials={testimonials.map((t) => ({
        id: t.id,
        name: t.name,
        role: t.role,
        country: t.country,
        quote: t.quote,
        rating: t.rating,
        featured: t.featured,
      }))}
    />
  );
}

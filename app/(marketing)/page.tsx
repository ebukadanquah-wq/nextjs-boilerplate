import Link from "next/link";
import { Star, Check, ArrowRight, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FadeIn } from "@/components/marketing/motion";
import { AnimatedCounter } from "@/components/marketing/animated-counter";
import { DynamicIcon } from "@/components/marketing/icon";
import {
  STATS,
  SERVICES,
  WHY_CHOOSE,
  DESTINATIONS,
  FAQS,
  SITE,
  formatCurrencyMaybe,
} from "@/lib/home-helpers";
import {
  getFeaturedUniversities,
  getScholarshipsPreview,
  getTestimonials,
} from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [universities, scholarships, testimonials] = await Promise.all([
    getFeaturedUniversities(),
    getScholarshipsPreview(),
    getTestimonials(),
  ]);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--color-gold)_0%,_transparent_45%)] opacity-15" />
        <div className="mx-auto max-w-7xl px-4 py-24 text-center sm:px-6 md:py-32">
          <FadeIn>
            <Badge tone="gold" className="mb-5">
              AI-Powered University Enrollment
            </Badge>
          </FadeIn>
          <FadeIn delay={0.05}>
            <h1 className="mx-auto max-w-4xl text-4xl font-bold leading-tight tracking-tight md:text-6xl">
              Study Abroad <span className="gold-gradient-text">Without Stress</span>
            </h1>
          </FadeIn>
          <FadeIn delay={0.1}>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
              From choosing the right university to securing your visa, DQ-ENROLL
              guides you through every step of your journey abroad.
            </p>
          </FadeIn>
          <FadeIn delay={0.15}>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link href="/register">
                <Button variant="gold" size="lg">
                  Apply Now <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/contact">
                <Button variant="outline" size="lg">
                  Free Consultation
                </Button>
              </Link>
            </div>
          </FadeIn>

          <div className="mx-auto mt-16 grid max-w-3xl grid-cols-2 gap-6 md:grid-cols-4">
            {STATS.map((s) => (
              <FadeIn key={s.label}>
                <div className="text-center">
                  <div className="text-3xl font-bold text-gold md:text-4xl">
                    <AnimatedCounter value={s.value} suffix={s.suffix} />
                  </div>
                  <div className="mt-1 text-sm text-muted-foreground">
                    {s.label}
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Why choose */}
      <Section id="why" title="Why Choose DQ-ENROLL" subtitle="Your success is our mission.">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {WHY_CHOOSE.map((w, i) => (
            <FadeIn key={w.title} delay={i * 0.05}>
              <Card className="h-full">
                <CardContent className="pt-6">
                  <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gold/15">
                    <DynamicIcon name={w.icon} className="h-5 w-5 text-gold" />
                  </div>
                  <h3 className="font-semibold">{w.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {w.description}
                  </p>
                </CardContent>
              </Card>
            </FadeIn>
          ))}
        </div>
      </Section>

      {/* Services */}
      <Section
        id="services"
        title="Our Services"
        subtitle="Everything you need to study abroad, in one place."
        muted
      >
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <FadeIn key={s.title} delay={i * 0.05}>
              <Card className="h-full">
                <CardContent className="pt-6">
                  <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gold/15">
                    <DynamicIcon name={s.icon} className="h-5 w-5 text-gold" />
                  </div>
                  <h3 className="font-semibold">{s.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {s.description}
                  </p>
                </CardContent>
              </Card>
            </FadeIn>
          ))}
        </div>
      </Section>

      {/* Destinations */}
      <Section
        id="destinations"
        title="Study Destinations"
        subtitle="Popular countries our students love."
      >
        <div className="flex flex-wrap justify-center gap-4">
          {DESTINATIONS.map((d, i) => (
            <FadeIn key={d.code} delay={i * 0.04}>
              <div className="flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5">
                <span className="text-xl">{d.flag}</span>
                <span className="text-sm font-medium">{d.name}</span>
              </div>
            </FadeIn>
          ))}
        </div>
      </Section>

      {/* Partner universities */}
      <Section
        id="universities"
        title="Partner Universities"
        subtitle="Top institutions ready to welcome you."
        muted
      >
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {universities.map((u, i) => (
            <FadeIn key={u.id} delay={i * 0.05}>
              <Card className="h-full">
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between">
                    <h3 className="font-semibold">{u.name}</h3>
                    {u.scholarshipsAvailable && (
                      <Badge tone="gold">Scholarships</Badge>
                    )}
                  </div>
                  <p className="mt-1 flex items-center gap-1 text-sm text-muted-foreground">
                    <MapPin className="h-3.5 w-3.5" />
                    {[u.city, u.countryName].filter(Boolean).join(", ")}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {u.programs.slice(0, 3).map((p) => (
                      <Badge key={p}>{p}</Badge>
                    ))}
                  </div>
                  <p className="mt-4 text-sm text-muted-foreground">
                    Tuition from{" "}
                    <span className="font-semibold text-foreground">
                      {formatCurrencyMaybe(u.tuition, u.currency)}
                    </span>
                    /yr
                  </p>
                </CardContent>
              </Card>
            </FadeIn>
          ))}
        </div>
      </Section>

      {/* Scholarships */}
      <Section
        id="scholarships"
        title="Scholarships"
        subtitle="Fund your education with awards you qualify for."
      >
        <div className="grid gap-6 md:grid-cols-3">
          {scholarships.map((s, i) => (
            <FadeIn key={s.id} delay={i * 0.05}>
              <Card className="h-full border-gold/30">
                <CardContent className="pt-6">
                  <Badge tone="gold">{s.amount}</Badge>
                  <h3 className="mt-3 font-semibold">{s.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {s.description}
                  </p>
                  <p className="mt-3 text-xs text-muted-foreground">
                    {s.provider} · {s.country} · {s.level}
                  </p>
                </CardContent>
              </Card>
            </FadeIn>
          ))}
        </div>
      </Section>

      {/* Testimonials / Success stories */}
      <Section
        id="testimonials"
        title="Student Success Stories"
        subtitle="Real students, real results."
        muted
      >
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <FadeIn key={t.id} delay={i * 0.05}>
              <Card className="h-full">
                <CardContent className="pt-6">
                  <div className="mb-3 flex gap-0.5">
                    {Array.from({ length: t.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-4 w-4 fill-gold text-gold"
                      />
                    ))}
                  </div>
                  <p className="text-sm">&ldquo;{t.quote}&rdquo;</p>
                  <div className="mt-4 text-sm">
                    <div className="font-semibold">{t.name}</div>
                    <div className="text-muted-foreground">
                      {[t.role, t.country].filter(Boolean).join(" · ")}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </FadeIn>
          ))}
        </div>
      </Section>

      {/* FAQ */}
      <Section id="faq" title="Frequently Asked Questions">
        <div className="mx-auto max-w-3xl divide-y divide-border">
          {FAQS.map((f) => (
            <details key={f.q} className="group py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between font-medium">
                {f.q}
                <span className="text-gold transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-2 text-sm text-muted-foreground">{f.a}</p>
            </details>
          ))}
        </div>
      </Section>

      {/* Contact CTA */}
      <section className="border-y border-border bg-muted/40">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-4 py-16 text-center sm:px-6">
          <h2 className="text-3xl font-bold">Ready to start your journey?</h2>
          <p className="max-w-xl text-muted-foreground">
            Book a free consultation with our advisors and take the first step
            toward studying abroad.
          </p>
          <ul className="flex flex-wrap justify-center gap-4 text-sm">
            {["No hidden fees", "Expert advisors", "98% visa success"].map(
              (item) => (
                <li key={item} className="flex items-center gap-1.5">
                  <Check className="h-4 w-4 text-gold" /> {item}
                </li>
              ),
            )}
          </ul>
          <Link href="/contact">
            <Button variant="gold" size="lg">
              Contact Us <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
          <p className="text-xs text-muted-foreground">
            Or reach us directly at {SITE.email} · {SITE.phone}
          </p>
        </div>
      </section>
    </>
  );
}

function Section({
  id,
  title,
  subtitle,
  children,
  muted,
}: {
  id: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  muted?: boolean;
}) {
  return (
    <section
      id={id}
      className={muted ? "bg-muted/40" : undefined}
    >
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <FadeIn>
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold md:text-4xl">{title}</h2>
            {subtitle && (
              <p className="mt-3 text-muted-foreground">{subtitle}</p>
            )}
          </div>
        </FadeIn>
        {children}
      </div>
    </section>
  );
}

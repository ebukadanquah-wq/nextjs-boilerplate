import { TESTIMONIALS } from "../lib/content";
import { Icon } from "./Icon";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Testimonials() {
  return (
    <section
      id="testimonials"
      className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8"
    >
      <SectionHeading
        eyebrow="Testimonials"
        title={
          <>
            Loved by students &amp;{" "}
            <span className="text-gradient-gold">parents</span>
          </>
        }
        description="We measure our success by the trust families place in us."
      />

      <div className="mt-14 grid gap-6 sm:grid-cols-2">
        {TESTIMONIALS.map((t, i) => (
          <Reveal
            key={t.name}
            delayIndex={i % 2}
            as="article"
            className="rounded-2xl border border-border bg-surface/50 p-7 transition-colors hover:border-gold/40"
          >
            <div className="flex gap-1 text-gold" aria-label="5 out of 5 stars">
              {Array.from({ length: 5 }).map((_, s) => (
                <Icon key={s} name="star" size={16} />
              ))}
            </div>
            <p className="mt-4 text-base leading-relaxed text-foreground/90">
              &ldquo;{t.quote}&rdquo;
            </p>
            <div className="mt-6 flex items-center gap-3">
              <span
                className="grid h-10 w-10 place-items-center rounded-full border border-border bg-background text-xs font-bold text-gold"
                aria-hidden="true"
              >
                {t.initials}
              </span>
              <div>
                <p className="text-sm font-semibold">{t.name}</p>
                <p className="text-xs text-muted">{t.role}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

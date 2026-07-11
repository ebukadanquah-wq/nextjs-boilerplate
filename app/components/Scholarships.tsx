import { SCHOLARSHIPS } from "../lib/content";
import { Icon } from "./Icon";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Scholarships() {
  return (
    <section
      id="scholarships"
      className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8"
    >
      <SectionHeading
        eyebrow="Scholarships"
        title={
          <>
            Fund your dream with{" "}
            <span className="text-gradient-gold">scholarships</span>
          </>
        }
        description="Many of our students secure partial or full funding. We help you find and win the awards you qualify for."
      />

      <div className="mt-14 grid gap-6 lg:grid-cols-3">
        {SCHOLARSHIPS.map((item, i) => (
          <Reveal
            key={item.title}
            delayIndex={i}
            as="article"
            className="relative overflow-hidden rounded-2xl border border-border bg-surface/50 p-7 transition-colors hover:border-gold/40"
          >
            <div className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 gold-glow" />
            <div className="relative flex items-center justify-between">
              <span className="grid h-12 w-12 place-items-center rounded-xl border border-border bg-background text-gold">
                <Icon name="award" size={24} />
              </span>
              <span className="rounded-full border border-gold/40 bg-gold/10 px-3 py-1 text-xs font-semibold text-gold">
                {item.tag}
              </span>
            </div>
            <h3 className="relative mt-5 text-lg font-semibold">{item.title}</h3>
            <p className="relative mt-2 text-sm leading-relaxed text-muted">
              {item.description}
            </p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

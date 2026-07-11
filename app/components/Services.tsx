import { SERVICES } from "../lib/content";
import { Icon } from "./Icon";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Services() {
  return (
    <section id="services" className="relative border-y border-border bg-surface/30">
      <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Services"
          title="Everything you need, end to end"
          description="From your first shortlist to your arrival on campus, we handle the details that make or break an application."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, i) => (
            <Reveal
              key={service.title}
              delayIndex={i % 3}
              as="article"
              className="relative overflow-hidden rounded-2xl border border-border bg-background p-6 transition-all hover:-translate-y-1 hover:border-gold/40"
            >
              <div className="flex items-start justify-between">
                <h3 className="max-w-[80%] text-lg font-semibold">
                  {service.title}
                </h3>
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-border text-gold">
                  <Icon name="arrow" size={16} />
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {service.description}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

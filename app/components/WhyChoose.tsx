import { WHY_CHOOSE } from "../lib/content";
import { Icon, type IconName } from "./Icon";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function WhyChoose() {
  return (
    <section id="why-us" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Why Choose Us"
        title={
          <>
            Why students trust <span className="text-gradient-gold">DQ-ENROLL</span>
          </>
        }
        description="We combine personal attention with a proven, end-to-end process — so you can focus on your future, not the paperwork."
      />

      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {WHY_CHOOSE.map((feature, i) => (
          <Reveal
            key={feature.title}
            delayIndex={i % 3}
            as="article"
            className="group rounded-2xl border border-border bg-surface/50 p-6 transition-colors hover:border-gold/40 hover:bg-surface"
          >
            <span className="grid h-12 w-12 place-items-center rounded-xl border border-border bg-background text-gold transition-colors group-hover:border-gold/50">
              <Icon name={feature.icon as IconName} size={24} />
            </span>
            <h3 className="mt-5 text-lg font-semibold">{feature.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {feature.description}
            </p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

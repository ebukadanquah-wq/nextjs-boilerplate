import { UNIVERSITIES } from "../lib/content";
import { Icon } from "./Icon";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Universities() {
  return (
    <section id="universities" className="relative border-y border-border bg-surface/30">
      <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Partner Universities"
          title="35+ partner universities worldwide"
          description="Direct relationships that give our students a genuine edge in admissions."
        />

        <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {UNIVERSITIES.map((name, i) => (
            <Reveal
              key={name}
              delayIndex={i % 4}
              className="flex items-center gap-3 rounded-xl border border-border bg-background px-4 py-5 text-sm font-medium transition-colors hover:border-gold/40"
            >
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-border text-gold">
                <Icon name="check" size={16} />
              </span>
              <span className="leading-snug">{name}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

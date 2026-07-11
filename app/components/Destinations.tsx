import { DESTINATIONS } from "../lib/content";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Destinations() {
  return (
    <section
      id="destinations"
      className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8"
    >
      <SectionHeading
        eyebrow="Study Destinations"
        title={
          <>
            Where will you <span className="text-gradient-gold">study?</span>
          </>
        }
        description="We place students across the world's most sought-after education destinations."
      />

      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {DESTINATIONS.map((dest, i) => (
          <Reveal
            key={dest.country}
            delayIndex={i % 3}
            as="article"
            className="group flex items-center gap-4 rounded-2xl border border-border bg-surface/50 p-5 transition-colors hover:border-gold/40 hover:bg-surface"
          >
            <span
              className="grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-background text-3xl"
              aria-hidden="true"
            >
              {dest.flag}
            </span>
            <div>
              <h3 className="font-semibold transition-colors group-hover:text-gold">
                {dest.country}
              </h3>
              <p className="mt-1 text-sm text-muted">{dest.note}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

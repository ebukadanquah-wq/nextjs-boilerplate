import { SUCCESS_STORIES } from "../lib/content";
import { Icon } from "./Icon";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function SuccessStories() {
  return (
    <section id="success" className="relative border-y border-border bg-surface/30">
      <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Student Success Stories"
          title="Real students. Real results."
          description="Behind every statistic is a student who trusted us with their future — and landed it."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {SUCCESS_STORIES.map((story, i) => (
            <Reveal
              key={story.name}
              delayIndex={i}
              as="article"
              className="flex flex-col rounded-2xl border border-border bg-background p-7 transition-colors hover:border-gold/40"
            >
              <div className="flex items-center gap-4">
                <span
                  className="grid h-12 w-12 place-items-center rounded-full text-sm font-bold text-black"
                  style={{
                    background:
                      "linear-gradient(135deg,#f6e27a 0%,#d4af37 55%,#b8860b 100%)",
                  }}
                  aria-hidden="true"
                >
                  {story.initials}
                </span>
                <div>
                  <h3 className="font-semibold">{story.name}</h3>
                  <p className="text-xs text-gold">{story.outcome}</p>
                </div>
              </div>
              <Icon name="star" size={18} className="mt-6 text-gold" />
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                &ldquo;{story.quote}&rdquo;
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

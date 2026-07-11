import { STATS } from "../lib/content";
import { Counter } from "./Counter";
import { Reveal } from "./Reveal";

export function Stats() {
  return (
    <section className="relative border-y border-border bg-surface/40">
      <div className="pointer-events-none absolute inset-0 gold-glow opacity-40" />
      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <dl className="grid grid-cols-2 gap-8 lg:grid-cols-4">
          {STATS.map((stat, i) => (
            <Reveal key={stat.label} delayIndex={i} className="text-center">
              <dt className="text-4xl font-bold text-gradient-gold sm:text-5xl">
                <Counter to={stat.value} suffix={stat.suffix} />
              </dt>
              <dd className="mt-2 text-sm text-muted sm:text-base">
                {stat.label}
              </dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}

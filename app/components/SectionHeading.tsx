import { Reveal } from "./Reveal";

type SectionHeadingProps = {
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <Reveal>
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
          {eyebrow}
        </span>
      </Reveal>
      <Reveal delayIndex={1}>
        <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
          {title}
        </h2>
      </Reveal>
      {description && (
        <Reveal delayIndex={2}>
          <p className="mt-4 text-base leading-relaxed text-muted">
            {description}
          </p>
        </Reveal>
      )}
      <Reveal delayIndex={2}>
        <div className="mx-auto mt-6 h-px w-24 hairline" />
      </Reveal>
    </div>
  );
}

type LogoProps = {
  className?: string;
};

/** DQ-ENROLL wordmark with a gold monogram badge. */
export function Logo({ className }: LogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className ?? ""}`}>
      <span
        className="grid h-9 w-9 place-items-center rounded-lg text-sm font-bold text-black shadow-[0_0_20px_rgba(212,175,55,0.35)]"
        style={{
          background: "linear-gradient(135deg,#f6e27a 0%,#d4af37 55%,#b8860b 100%)",
        }}
        aria-hidden="true"
      >
        DQ
      </span>
      <span className="text-lg font-semibold tracking-tight text-foreground">
        DQ<span className="text-gradient-gold">-ENROLL</span>
      </span>
    </span>
  );
}

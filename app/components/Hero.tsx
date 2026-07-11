"use client";

import { motion } from "framer-motion";
import { Icon } from "./Icon";

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 26 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-16"
    >
      {/* Ambient gold glows */}
      <div className="pointer-events-none absolute -top-24 left-1/2 h-[520px] w-[520px] -translate-x-1/2 gold-glow" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-[360px] w-[360px] gold-glow opacity-70" />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(to right,#fff 1px,transparent 1px),linear-gradient(to bottom,#fff 1px,transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      <motion.div
        variants={container}
        initial="hidden"
        animate="visible"
        className="relative mx-auto w-full max-w-7xl px-4 py-20 text-center sm:px-6 lg:px-8"
      >
        <motion.span
          variants={item}
          className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 px-4 py-1.5 text-xs font-medium text-gold backdrop-blur"
        >
          <Icon name="star" size={14} />
          Trusted by 500+ students worldwide
        </motion.span>

        <motion.h1
          variants={item}
          className="mx-auto mt-6 max-w-4xl text-4xl font-bold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl"
        >
          Study Abroad{" "}
          <span className="text-gradient-gold">Without Stress</span>
        </motion.h1>

        <motion.p
          variants={item}
          className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg"
        >
          We help students secure admission into world-class universities with
          personalized guidance from application to visa approval.
        </motion.p>

        <motion.div
          variants={item}
          className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <a
            href="#contact"
            className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-gold-soft to-gold-deep px-7 py-3.5 text-sm font-semibold text-black shadow-[0_0_28px_rgba(212,175,55,0.35)] transition-transform hover:scale-[1.03] sm:w-auto"
          >
            Apply Now
            <Icon
              name="arrow"
              size={18}
              className="transition-transform group-hover:translate-x-1"
            />
          </a>
          <a
            href="#contact"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-border bg-surface/50 px-7 py-3.5 text-sm font-semibold text-foreground backdrop-blur transition-colors hover:border-gold hover:text-gold sm:w-auto"
          >
            Free Consultation
          </a>
        </motion.div>

        <motion.p variants={item} className="mt-6 text-xs text-muted">
          No obligation • Response within 24 hours
        </motion.p>
      </motion.div>
    </section>
  );
}

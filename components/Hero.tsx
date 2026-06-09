"use client";

import { motion } from "framer-motion";
import { profile, metrics } from "@/lib/data";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] } },
};

export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden px-6 pb-24 pt-40 sm:pt-48"
    >
      <div className="bg-aura pointer-events-none absolute inset-0" />
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-60" />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative mx-auto max-w-4xl"
      >
        <motion.div variants={item} className="mb-8 flex items-center gap-2.5">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
          </span>
          <span className="font-mono text-xs tracking-wide text-muted">
            Open to 2026 New-Grad SWE / AI Engineer roles
          </span>
        </motion.div>

        <motion.h1
          variants={item}
          className="text-balance text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl"
        >
          {profile.tagline}{" "}
          <span className="text-accent">{profile.taglineAccent}</span>
        </motion.h1>

        <motion.p
          variants={item}
          className="mt-7 max-w-2xl text-pretty text-base leading-relaxed text-muted sm:text-lg"
        >
          {profile.blurb}
        </motion.p>

        <motion.div variants={item} className="mt-10 flex flex-wrap items-center gap-3">
          <a
            href="#projects"
            className="group inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition-transform hover:-translate-y-0.5"
          >
            View my work
            <span className="transition-transform group-hover:translate-x-0.5">→</span>
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
          >
            Get in touch
          </a>
        </motion.div>
      </motion.div>

      {/* Impact metrics strip */}
      <motion.dl
        variants={container}
        initial="hidden"
        animate="show"
        className="relative mx-auto mt-20 grid max-w-4xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-4"
      >
        {metrics.map((m) => (
          <motion.div
            key={m.label}
            variants={item}
            className="bg-background p-5 sm:p-6"
          >
            <dt className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              {m.value}
            </dt>
            <dd className="mt-1 text-xs leading-snug text-muted">{m.label}</dd>
          </motion.div>
        ))}
      </motion.dl>
    </section>
  );
}

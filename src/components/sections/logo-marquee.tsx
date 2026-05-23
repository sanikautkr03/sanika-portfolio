"use client";

import { motion } from "framer-motion";

const logos = [
  "KLE Technological University",
  "Medicodio AI",
  "GlobalCodio",
  "Next.js",
  "React",
  "NestJS",
  "PostgreSQL",
  "Python",
  "TypeScript",
  "MongoDB",
];

export function LogoMarquee() {
  const items = [...logos, ...logos];

  return (
    <section className="relative border-y border-black/5 bg-white py-10" aria-label="Trusted stack">
      <p className="mb-8 text-center text-[10px] font-bold tracking-[0.2em] text-[var(--color-ink-muted)] uppercase">
        Trusted stack · Production experience
      </p>
      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-white to-transparent sm:w-32" aria-hidden />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-white to-transparent sm:w-32" aria-hidden />
        <motion.div
          className="flex w-max gap-8 sm:gap-16"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 32, repeat: Infinity, ease: "linear" }}
          aria-hidden
        >
          {items.map((name, i) => (
            <span
              key={`${name}-${i}`}
              className="whitespace-nowrap text-sm font-semibold text-black/20 transition-colors hover:text-black/40 sm:text-base"
            >
              {name}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import { capabilities } from "@/data/capabilities";
import { CinematicMesh } from "@/components/effects/cinematic-mesh";
import { fadeUp } from "@/lib/motion";
import { cn } from "@/lib/utils";

export function CapabilitiesSection() {
  return (
    <section
      id="capabilities"
      className="relative scroll-anchor overflow-hidden border-b border-black/5 bg-white py-[var(--section-padding)]"
    >
      <CinematicMesh variant="light" className="opacity-50" />
      <div className="relative z-10 mx-auto max-w-[var(--layout-max)] px-[clamp(1rem,5vw,2rem)]">
        <motion.div
          className="mb-12 max-w-2xl md:mb-14"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{ visible: { transition: { staggerChildren: 0.08 } } }}
        >
          <motion.p variants={fadeUp} className="text-sm font-medium tracking-widest text-brand-blue uppercase">
            What I deliver
          </motion.p>
          <motion.h2
            variants={fadeUp}
            custom={1}
            className="mt-3 text-[clamp(1.75rem,4vw,2.5rem)] font-bold tracking-tight"
          >
            Engineering across the full product lifecycle.
          </motion.h2>
          <motion.p variants={fadeUp} custom={2} className="mt-4 text-[var(--color-ink-muted)]">
            AI systems, full-stack apps, client delivery, and research — visualized as capabilities
            recruiters can scan in seconds.
          </motion.p>
        </motion.div>

        <div className="bento-capabilities">
          {capabilities.map((cap, i) => {
            const Icon = cap.icon;
            const isHero = i === 0;
            return (
              <motion.article
                key={cap.id}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-40px" }}
                whileHover={{ y: -5 }}
                className={cn(
                  "glass-card group relative flex flex-col overflow-hidden rounded-2xl p-6 transition-shadow hover:shadow-[var(--shadow-notion-hover)]",
                  isHero ? "bento-cap-hero justify-center" : "bento-cap-item"
                )}
              >
                <div
                  className="absolute -right-8 -top-8 h-24 w-24 rounded-full opacity-20 blur-2xl transition-opacity group-hover:opacity-40"
                  style={{ background: cap.accent }}
                />
                <div
                  className="flex h-11 w-11 items-center justify-center rounded-xl"
                  style={{
                    background: `color-mix(in srgb, ${cap.accent} 12%, transparent)`,
                    color: cap.accent,
                  }}
                >
                  <Icon className="h-5 w-5" aria-hidden />
                </div>
                <h3 className={cn("mt-4 font-semibold", isHero && "text-xl md:text-2xl")}>
                  {cap.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                  {cap.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

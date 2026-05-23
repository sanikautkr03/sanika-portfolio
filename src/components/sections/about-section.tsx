"use client";

import { motion } from "framer-motion";
import { profile, education, linkedInHighlights } from "@/data/profile";
import { journey } from "@/data/capabilities";
import { SectionShell } from "@/components/ui/section-shell";
import { getTintClass } from "@/lib/tints";
import { CinematicMesh } from "@/components/effects/cinematic-mesh";
import { MotionStagger, MotionStaggerItem } from "@/components/effects/motion-reveal";
import { AboutPillars } from "@/components/visuals/about-pillars";
import { fadeUp } from "@/lib/motion";

export function AboutSection() {
  return (
    <div className="section-pinned relative overflow-hidden bg-white">
      <CinematicMesh variant="light" className="opacity-80" />
      <SectionShell
        id="about"
        eyebrow="About"
        title="Builder mindset. Production delivery."
        description={profile.summary}
        className="relative z-10 bg-transparent"
      >
        <AboutPillars />
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Profile visual column */}
          <motion.div
            className="lg:col-span-5"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="glass-card relative overflow-hidden rounded-3xl p-8">
              <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-brand-blue/10 blur-3xl" aria-hidden />
              <div className="relative flex items-start gap-5">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-navy text-xl font-bold text-white">
                  SU
                </div>
                <div>
                  <h3 className="text-xl font-bold">{profile.shortName}</h3>
                  <p className="text-[var(--color-ink-muted)]">{profile.title}</p>
                  <p className="mt-2 text-sm">{profile.location}</p>
                </div>
              </div>
              <blockquote className="mt-8 font-serif text-2xl leading-snug italic">
                &ldquo;{profile.headline}&rdquo;
              </blockquote>
              <MotionStagger className="mt-8 space-y-2">
                {linkedInHighlights.slice(0, 4).map((h) => (
                  <MotionStaggerItem
                    key={h}
                    className="flex gap-2 text-sm text-[var(--color-ink-muted)]"
                  >
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-brand-blue" />
                    {h}
                  </MotionStaggerItem>
                ))}
              </MotionStagger>
            </div>
          </motion.div>

          {/* Journey timeline */}
          <div className="lg:col-span-7">
            <h3 className="mb-6 text-sm font-semibold tracking-wide text-brand-blue uppercase">
              Journey
            </h3>
            <div className="relative space-y-0 border-l-2 border-brand-blue/20 pl-8">
              {journey.map((step, i) => (
                <motion.div
                  key={step.year + step.label}
                  custom={i}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className="relative pb-10 last:pb-0"
                >
                  <span className="absolute -left-[2.15rem] top-1 flex h-4 w-4 items-center justify-center rounded-full border-2 border-white bg-brand-blue shadow-[var(--glow-blue)]" />
                  <p className="font-mono text-xs text-brand-blue">{step.year}</p>
                  <p className="mt-1 font-semibold">{step.label}</p>
                  <p className="text-sm text-[var(--color-ink-muted)]">{step.detail}</p>
                </motion.div>
              ))}
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {education.map((edu, i) => (
                <motion.article
                  key={edu.degree}
                  custom={i}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className={`rounded-xl border p-5 ${getTintClass(edu.tint)}`}
                >
                  <p className="text-[10px] font-medium tracking-wide uppercase text-[var(--color-ink-muted)]">
                    {edu.period}
                  </p>
                  <h4 className="mt-2 text-sm font-semibold leading-snug">{edu.degree}</h4>
                  <p className="mt-1 text-xs text-[var(--color-ink-muted)]">{edu.school}</p>
                  <p className="mt-2 font-mono text-sm font-bold">{edu.detail}</p>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </SectionShell>
    </div>
  );
}

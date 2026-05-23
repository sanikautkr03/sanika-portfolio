"use client";

import { motion } from "framer-motion";
import {
  Briefcase,
  Calendar,
  MapPin,
  MessageSquare,
  Rocket,
  Users,
  Zap,
} from "lucide-react";
import { experience } from "@/data/profile";
import { SectionShell } from "@/components/ui/section-shell";
import { Badge } from "@/components/ui/badge";
import { SplitReveal } from "@/components/effects/split-reveal";
import { ExperienceShowcase } from "@/components/visuals/experience-showcase";
import { easings, fadeUp, staggerContainer } from "@/lib/motion";
import { getTintClass } from "@/lib/tints";
import { cn } from "@/lib/utils";

const deliverySteps = [
  {
    icon: MessageSquare,
    phase: "01",
    label: "Discovery",
    detail: "Client demos, requirements workshops, and scope alignment.",
  },
  {
    icon: Users,
    phase: "02",
    label: "Alignment",
    detail: "Stakeholder sync, documentation, and sprint planning in Jira.",
  },
  {
    icon: Zap,
    phase: "03",
    label: "Sprint",
    detail: "Full-stack build, testing, and performance passes each cycle.",
  },
  {
    icon: Rocket,
    phase: "04",
    label: "Ship",
    detail: "Production deploy, client support, and iterative feedback.",
  },
] as const;

const impactMetrics = [
  { value: "Full-stack", label: "Scope" },
  { value: "Client-facing", label: "Delivery" },
  { value: "Agile", label: "Process" },
] as const;

export function ExperienceSection() {
  const job = experience[0];

  return (
    <div className="relative overflow-hidden bg-[var(--color-surface-soft)]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,rgba(9,127,232,0.06),transparent_50%)]" />

      <SectionShell
        id="experience"
        eyebrow="Experience"
        title=""
        description=""
        className="relative z-10 scroll-anchor"
      >
        <header className="mb-10 max-w-3xl md:mb-14">
          <p className="text-sm font-medium tracking-widest text-brand-blue uppercase">
            Experience
          </p>
          <SplitReveal
            as="h2"
            text="Shipping in production."
            className="mt-3 block text-[clamp(1.75rem,4vw,3rem)] font-bold leading-[1.08] tracking-tight text-[var(--color-ink)]"
            delay={0.05}
          />
          <motion.p
            className="mt-4 max-w-2xl text-lg leading-relaxed text-[var(--color-ink-muted)]"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: easings.headline }}
          >
            Client-facing engineering on{" "}
            <span className="font-medium text-[var(--color-ink)]">GlobalCodio</span> — an
            AI-enabled immigration platform at Medicodio AI. From discovery to production deploy.
          </motion.p>
        </header>

        {/* Featured role — Notion navy band + Thibaut editorial split */}
        <motion.article
          className="overflow-hidden rounded-3xl border border-black/5 bg-white text-[var(--color-ink)] shadow-[var(--shadow-notion-hover)]"
          initial={{ opacity: 1, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-8%" }}
          transition={{ duration: 0.85, ease: easings.rise }}
        >
          {/* Role header band */}
          <div className="relative overflow-hidden bg-navy px-6 py-8 text-white md:px-10 md:py-10">
            <div className="noise absolute inset-0 opacity-30" aria-hidden />
            <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-brand-blue/25 blur-3xl" aria-hidden />

            <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3 py-1 text-xs font-medium text-emerald-200">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    Current role
                  </span>
                  <span className="font-mono text-xs text-white/45">{job.period}</span>
                </div>

                <div className="mt-6 flex items-start gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white text-navy shadow-lg">
                    <Briefcase className="h-7 w-7" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold tracking-tight md:text-3xl">{job.role}</h3>
                    <p className="mt-1 text-white/70">{job.company}</p>
                    <p className="mt-2 text-sm font-medium text-brand-blue-soft">{job.project}</p>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-4 text-sm text-white/55">
                  <span className="inline-flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-brand-blue-soft" />
                    {job.location}
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-brand-blue-soft" />
                    {job.period}
                  </span>
                </div>
              </div>

              <div className="grid w-full grid-cols-3 gap-2 sm:max-w-sm lg:max-w-xs">
                {impactMetrics.map((m) => (
                  <div
                    key={m.label}
                    className="flex min-h-[4.25rem] flex-col items-center justify-center rounded-xl border border-white/10 bg-white/5 px-2 py-3 text-center backdrop-blur-sm"
                  >
                    <p className="text-sm font-bold text-white">{m.value}</p>
                    <p className="mt-1 text-[10px] uppercase tracking-wider text-white/55">
                      {m.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Body — equal two-column grid */}
          <div className="grid gap-0 lg:grid-cols-2 lg:items-stretch">
            {/* Product visual */}
            <div className="flex flex-col border-b border-black/5 p-6 lg:border-b-0 lg:border-r lg:p-8">
              <p className="text-xs font-semibold tracking-widest text-brand-blue uppercase">
                Product
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                Immigration teams use GlobalCodio for AI-assisted visa workflows, task routing,
                and production APIs — where engineering meets client trust.
              </p>
              <div className="mt-6 flex flex-1 flex-col">
                <ExperienceShowcase />
              </div>
            </div>

            {/* Delivery + highlights */}
            <div className="flex flex-col p-6 md:p-8 lg:p-8">
              <p className="text-xs font-semibold tracking-widest text-brand-blue uppercase">
                How I deliver
              </p>

              <motion.ol
                className="relative mt-6 space-y-0"
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-5%" }}
              >
                <div
                  className="absolute bottom-4 left-[1.35rem] top-4 hidden w-px bg-gradient-to-b from-brand-blue/40 via-brand-blue/20 to-transparent md:block"
                  aria-hidden
                />
                {deliverySteps.map((step, i) => {
                  const Icon = step.icon;
                  return (
                    <motion.li
                      key={step.phase}
                      custom={i}
                      variants={fadeUp}
                      className="relative flex gap-4 pb-8 last:pb-0 md:gap-5"
                    >
                      <div className="relative z-10 flex shrink-0 flex-col items-center">
                        <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-brand-blue/15 bg-brand-blue/5 shadow-sm">
                          <Icon className="h-5 w-5 text-brand-blue" />
                        </div>
                        <span className="mt-2 font-mono text-[10px] font-bold text-brand-blue/70">
                          {step.phase}
                        </span>
                      </div>
                      <div className="min-w-0 flex-1 pt-1">
                        <p className="font-semibold text-[var(--color-ink)]">{step.label}</p>
                        <p className="mt-1 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                          {step.detail}
                        </p>
                      </div>
                    </motion.li>
                  );
                })}
              </motion.ol>

              <div className="mt-10 border-t border-black/5 pt-8">
                <p className="text-xs font-semibold tracking-widest text-[var(--color-ink-muted)] uppercase">
                  Key contributions
                </p>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {job.highlights.map((h, i) => (
                    <motion.li
                      key={h}
                      initial={{ opacity: 1, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        delay: 0.08 * i,
                        duration: 0.55,
                        ease: easings.headline,
                      }}
                      whileHover={{ y: -2 }}
                      className={cn(
                        "rounded-xl border border-black/[0.06] p-4 transition-shadow hover:shadow-[var(--shadow-notion)]",
                        getTintClass(job.tint)
                      )}
                    >
                      <span className="font-mono text-[10px] font-bold text-brand-blue">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink)]">{h}</p>
                    </motion.li>
                  ))}
                </ul>
              </div>

              <div className="mt-8">
                <p className="text-xs font-semibold tracking-widest text-[var(--color-ink-muted)] uppercase">
                  Stack
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {job.stack.map((t) => (
                    <Badge key={t} className="bg-white shadow-sm">
                      {t}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.article>
      </SectionShell>
    </div>
  );
}

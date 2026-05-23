"use client";

import { AnimatePresence, motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";
import { ArrowUpRight, ChevronDown, GitBranch } from "lucide-react";
import { useRef, useState } from "react";
import type { Project } from "@/data/projects";
import { ProjectPreview } from "@/components/visuals/project-preview";
import { Badge } from "@/components/ui/badge";
import { getTintClass, type TintKey } from "@/lib/tints";
import { cn } from "@/lib/utils";

export function ProjectCard({
  project,
  featured,
  layoutClass,
  index = 0,
}: {
  project: Project;
  featured?: boolean;
  layoutClass?: string;
  index?: number;
}) {
  const [expanded, setExpanded] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useMotionValue(0), { stiffness: 200, damping: 25 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 200, damping: 25 });
  const spotlight = useMotionTemplate`radial-gradient(400px circle at ${x}px ${y}px, color-mix(in srgb, var(--color-brand-blue) 18%, transparent), transparent 65%)`;

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    x.set(e.clientX - rect.left);
    y.set(e.clientY - rect.top);
    rotateX.set((e.clientY - rect.top - rect.height / 2) / 25);
    rotateY.set((e.clientX - rect.left - rect.width / 2) / 25);
  };

  const onLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  const statusLabel = {
    production: "Production",
    research: "Research",
    academic: "Academic",
    internship: "Internship",
  }[project.status];

  return (
    <motion.article
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -6 }}
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-3xl border border-black/5 bg-white shadow-[var(--shadow-notion)] transition-shadow hover:shadow-[var(--shadow-notion-hover)] [perspective:1200px]",
        layoutClass,
        getTintClass(project.tint as TintKey)
      )}
      data-cursor="pointer"
    >
      <motion.div
        className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: spotlight }}
      />

      <div className="relative z-10 m-4 mb-0 overflow-hidden rounded-2xl border border-black/5 bg-gradient-to-br from-white/80 to-white/40 p-1 backdrop-blur-sm">
        <motion.div
          className="overflow-hidden rounded-[calc(1rem-2px)]"
          initial={{ clipPath: "inset(0 0 100% 0)" }}
          whileInView={{ clipPath: "inset(0 0 0% 0)" }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
        >
          <ProjectPreview slug={project.slug} />
        </motion.div>
      </div>

      <div className="relative z-10 flex flex-1 flex-col p-6 md:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-block rounded-full bg-black/5 px-2.5 py-0.5 font-mono text-[10px] font-medium">
                {project.year}
              </span>
              <span className="rounded-full bg-brand-blue/10 px-2.5 py-0.5 text-[10px] font-semibold text-brand-blue">
                {statusLabel}
              </span>
            </div>
            <h3 className="mt-3 text-xl font-bold tracking-tight md:text-2xl">{project.title}</h3>
            <p className="mt-1 text-sm text-[var(--color-ink-muted)]">{project.role}</p>
          </div>
          {project.github ? (
            <motion.a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-black/10 bg-white"
              whileHover={{ rotate: 0, scale: 1.1 }}
              onClick={(e) => e.stopPropagation()}
              data-cursor="pointer"
              aria-label="View on GitHub"
            >
              <GitBranch className="h-4 w-4" />
            </motion.a>
          ) : (
            <motion.span
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-black/10 bg-white opacity-40"
              aria-label="Source not publicly available"
            >
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </motion.span>
          )}
        </div>

        <div className="mt-5 space-y-3">
          <div>
            <p className="text-[10px] font-bold tracking-wider text-[var(--color-ink-muted)] uppercase">
              Problem
            </p>
            <p className="mt-1 text-sm leading-relaxed text-[var(--color-ink)]">{project.problem}</p>
          </div>
          <div>
            <p className="text-[10px] font-bold tracking-wider text-brand-blue uppercase">Solution</p>
            <p className="mt-1 text-sm leading-relaxed text-[var(--color-ink-muted)]">{project.solution}</p>
          </div>
        </div>

        <p className="mt-4 text-sm font-semibold text-brand-blue">{project.impact}</p>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.stack.map((t) => (
            <Badge key={t} className="bg-white/90">
              {t}
            </Badge>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setExpanded(!expanded)}
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg border border-black/10 bg-white/80 py-2.5 text-sm font-medium transition hover:bg-white"
          data-cursor="pointer"
        >
          Case study details
          <ChevronDown className={cn("h-4 w-4 transition", expanded && "rotate-180")} />
        </button>

        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="mt-6 grid gap-6 border-t border-black/10 pt-6 sm:grid-cols-2">
                <div>
                  <p className="text-xs font-semibold uppercase text-[var(--color-ink-muted)]">
                    Architecture
                  </p>
                  <ul className="mt-2 space-y-1.5">
                    {project.architecture.map((a) => (
                      <li key={a} className="text-sm text-[var(--color-ink-muted)]">
                        · {a}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase text-[var(--color-ink-muted)]">
                    Challenges
                  </p>
                  <ul className="mt-2 space-y-1.5">
                    {project.challenges.map((c) => (
                      <li key={c} className="text-sm text-[var(--color-ink-muted)]">
                        · {c}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-brand-blue hover:underline"
                  data-cursor="pointer"
                >
                  <GitBranch className="h-4 w-4" />
                  View source on GitHub
                </a>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.article>
  );
}

"use client";

import { projects } from "@/data/projects";
import { SectionShell } from "@/components/ui/section-shell";
import { SplitReveal } from "@/components/effects/split-reveal";
import { ProjectCard } from "./project-card";
export function ProjectsSection() {
  const displayProjects = [...projects].sort((a, b) =>
    a.featured === b.featured ? 0 : a.featured ? -1 : 1
  );

  return (
    <SectionShell
      id="projects"
      eyebrow="Projects"
      title=""
      description="Product case studies — architecture, impact, and GitHub where available."
      className="relative overflow-hidden bg-[var(--color-surface-soft)]"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_30%_0%,color-mix(in_srgb,var(--color-brand-blue)_10%,transparent),transparent_55%)]" />

      <SplitReveal
        as="h2"
        text="Engineering stories that ship."
        className="-mt-8 mb-4 block text-[clamp(1.75rem,4vw,2.5rem)] font-bold tracking-tight"
      />
      <p className="mb-12 max-w-2xl text-[var(--color-ink-muted)]">
        Research systems, mobile health apps, and systems programming — each project is a focused
        case study with architecture, constraints, and outcomes. Internship work lives in
        Experience.
      </p>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {displayProjects.map((p, i) => (
          <ProjectCard
            key={p.slug}
            project={p}
            featured={p.featured}
            layoutClass="h-full"
            index={i}
          />
        ))}
      </div>
    </SectionShell>
  );
}

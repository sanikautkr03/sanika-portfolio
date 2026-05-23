"use client";

import { publications } from "@/data/publications";
import { SectionShell } from "@/components/ui/section-shell";
import { SplitReveal } from "@/components/effects/split-reveal";
import { PublicationCard } from "./publication-card";

export function ResearchSection() {
  const published = publications.filter((p) => p.status === "published");
  const inProgress = publications.filter((p) => p.status === "in-progress");

  return (
    <SectionShell
      id="research"
      eyebrow="Research & Publications"
      title=""
      description="Peer-reviewed ML research and ongoing intelligent systems work — published at Springer ITAI 2025."
      className="bg-[var(--color-surface-soft)]"
    >
      <SplitReveal
        as="h2"
        text="Research that ships from lab to publication."
        className="-mt-8 mb-12 block text-3xl font-bold tracking-tight md:text-4xl"
      />

      <div className="grid w-full grid-cols-1 gap-8">
        {publications.map((pub) => (
          <PublicationCard key={pub.id} publication={pub} />
        ))}
      </div>
    </SectionShell>
  );
}

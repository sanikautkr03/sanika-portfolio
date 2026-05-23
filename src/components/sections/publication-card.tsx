"use client";

import { AnimatePresence, motion } from "framer-motion";
import { BookOpen, ChevronDown, ExternalLink, GitBranch, Sparkles } from "lucide-react";
import { useState } from "react";
import type { Publication } from "@/data/publications";
import { Badge } from "@/components/ui/badge";
import { getTintClass } from "@/lib/tints";
import { cn } from "@/lib/utils";

export function PublicationCard({
  publication,
  featured = false,
}: {
  publication: Publication;
  featured?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const isPublished = publication.status === "published";

  return (
    <motion.article
      initial={{ opacity: 1, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8%" }}
      transition={{ duration: 0.75, ease: [0, 0.52, 0.4, 1] }}
      whileHover={{ y: -4 }}
      className={cn(
        "group relative w-full overflow-hidden rounded-3xl border border-black/5 shadow-[var(--shadow-notion)] transition-shadow hover:shadow-[var(--shadow-notion-hover)]",
        getTintClass(publication.tint),
        !isPublished && "research-glow"
      )}
    >
      {!isPublished && (
        <motion.div
          className="pointer-events-none absolute inset-0 rounded-3xl border border-[#ad6ded]/30"
          animate={{ opacity: [0.4, 0.85, 0.4] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          aria-hidden
        />
      )}
      <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#097fe8]/10 blur-3xl transition-opacity group-hover:opacity-100" />

      <div className="relative p-8 md:p-10">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div
              className={cn(
                "flex h-12 w-12 items-center justify-center rounded-xl",
                isPublished ? "bg-[#097fe8]/15 text-[#097fe8]" : "bg-[#ad6ded]/15 text-[#ad6ded]"
              )}
            >
              {isPublished ? <BookOpen className="h-6 w-6" /> : <Sparkles className="h-6 w-6" />}
            </div>
            <div>
              <span
                className={cn(
                  "inline-flex rounded-full px-2.5 py-0.5 text-[10px] font-bold tracking-wider uppercase",
                  isPublished
                    ? "bg-emerald-500/15 text-emerald-700"
                    : "bg-amber-500/15 text-amber-800"
                )}
              >
                {isPublished ? "Published" : "In Progress"}
              </span>
              <p className="mt-1 font-mono text-xs text-[var(--color-ink-muted)]">
                {publication.date}
              </p>
            </div>
          </div>

          {publication.metrics && (
            <div className="grid w-full min-w-0 grid-cols-3 gap-2 sm:max-w-xs">
              {publication.metrics.map((m) => (
                <div
                  key={m.label}
                  className="flex min-h-[4.25rem] flex-col items-center justify-center rounded-lg border border-black/5 bg-white/70 px-2 py-2 text-center backdrop-blur-sm"
                >
                  <p className="text-base font-bold leading-tight text-[var(--color-ink)] sm:text-lg">
                    {m.value}
                  </p>
                  <p className="mt-1 text-[10px] leading-tight text-[var(--color-ink-muted)]">
                    {m.label}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        <h3 className="mt-6 font-serif text-xl leading-snug font-medium text-[var(--color-ink)] md:text-2xl lg:text-[1.65rem]">
          {publication.title}
        </h3>
        <p className="mt-2 text-sm font-medium text-[#097fe8]">{publication.venue}</p>
        <p className="mt-4 text-sm leading-relaxed text-[var(--color-ink-muted)] line-clamp-3">
          {publication.abstract}
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {publication.tags.map((t) => (
            <Badge key={t}>{t}</Badge>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          {publication.url && (
            <a
              href={publication.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-[4px] bg-[#097fe8] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#006dd1]"
              data-cursor="pointer"
            >
              <ExternalLink className="h-4 w-4" />
              Read on Springer
            </a>
          )}
          {publication.github && (
            <a
              href={publication.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-[4px] border border-black/10 bg-white px-4 py-2 text-sm font-medium transition hover:bg-black/5"
              data-cursor="pointer"
            >
              <GitBranch className="h-4 w-4" />
              View repository
            </a>
          )}
          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="inline-flex items-center gap-2 rounded-[4px] border border-black/10 bg-white/80 px-4 py-2 text-sm font-medium transition hover:bg-white"
            data-cursor="pointer"
          >
            Details
            <ChevronDown className={cn("h-4 w-4 transition", open && "rotate-180")} />
          </button>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden"
            >
              <div className="mt-8 border-t border-black/10 pt-8">
                <p className="text-xs font-semibold tracking-wide text-[var(--color-ink-muted)] uppercase">
                  Key contributions
                </p>
                <ul className="mt-4 space-y-2">
                  {publication.highlights.map((h) => (
                    <li key={h} className="flex gap-2 text-sm">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#097fe8]" />
                      {h}
                    </li>
                  ))}
                </ul>
                {publication.authors.length > 0 && (
                  <p className="mt-6 text-xs text-[var(--color-ink-muted)]">
                    <span className="font-semibold text-[var(--color-ink)]">Authors: </span>
                    {publication.authors.join(" · ")}
                  </p>
                )}
                {publication.doi && (
                  <p className="mt-2 font-mono text-xs text-[var(--color-ink-muted)]">
                    DOI: {publication.doi}
                  </p>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.article>
  );
}

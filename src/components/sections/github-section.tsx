"use client";

import { motion } from "framer-motion";
import { ExternalLink, GitBranch } from "lucide-react";
import { githubProfile, githubRepos } from "@/data/github";
import { fadeUp } from "@/lib/motion";

export function GitHubSection() {
  return (
    <section id="github" className="relative border-y border-black/5 bg-white py-20 md:py-24">
      <div className="mx-auto max-w-[var(--layout-max)] px-[clamp(1rem,5vw,2rem)]">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{ visible: { transition: { staggerChildren: 0.08 } } }}
          className="mb-12 flex flex-wrap items-end justify-between gap-6"
        >
          <div>
            <motion.p variants={fadeUp} className="text-sm font-medium tracking-widest text-[#097fe8] uppercase">
              Open Source
            </motion.p>
            <motion.h2 variants={fadeUp} custom={1} className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
              Code on GitHub
            </motion.h2>
            <motion.p variants={fadeUp} custom={2} className="mt-3 max-w-xl text-[var(--color-ink-muted)]">
              {githubProfile.publicRepos}+ public repositories — V2X security, ML, networking, and systems
              programming.
            </motion.p>
          </div>
          <motion.a
            variants={fadeUp}
            custom={3}
            href={githubProfile.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-[4px] bg-black px-5 py-3 text-sm font-medium text-white transition hover:bg-neutral-800"
            data-cursor="pointer"
          >
            <GitBranch className="h-4 w-4" />
            @{githubProfile.username}
            <ExternalLink className="h-3.5 w-3.5 opacity-60" />
          </motion.a>
        </motion.div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {githubRepos.map((repo, i) => (
            <motion.a
              key={repo.name}
              href={repo.url}
              target="_blank"
              rel="noopener noreferrer"
              custom={i}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              whileHover={{ y: -4 }}
              className="glass-card group block rounded-2xl p-6 transition-shadow hover:shadow-[var(--shadow-notion-hover)]"
              data-cursor="pointer"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-sm font-semibold text-[#097fe8]">{repo.name}</span>
                <ExternalLink className="h-4 w-4 opacity-0 transition group-hover:opacity-100" />
              </div>
              <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                {repo.description}
              </p>
              <div className="mt-4 flex items-center justify-between text-xs text-[var(--color-ink-muted)]">
                <span>{repo.language ?? "—"}</span>
                <span>Updated {repo.updated}</span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

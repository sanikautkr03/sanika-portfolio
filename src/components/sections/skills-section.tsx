"use client";

import { motion } from "framer-motion";
import { skills, softSkills } from "@/data/profile";
import { SectionShell } from "@/components/ui/section-shell";
import { CinematicMesh } from "@/components/effects/cinematic-mesh";
import { SkillOrbit } from "@/components/visuals/skill-orbit";
import { Badge } from "@/components/ui/badge";
import { fadeUp } from "@/lib/motion";

const groups = [
  { label: "Languages", items: skills.languages, color: "var(--color-brand-blue)" },
  { label: "Frontend", items: skills.frontend, color: "var(--color-brand-blue-soft)" },
  { label: "Backend", items: skills.backend, color: "var(--color-brand-teal)" },
  { label: "Databases", items: skills.databases, color: "var(--color-brand-purple)" },
  { label: "Tools", items: skills.tools, color: "var(--color-brand-gold)" },
  { label: "AI & Automation", items: skills.ai, color: "var(--color-brand-amber)" },
] as const;

export function SkillsSection() {
  return (
    <div className="relative overflow-hidden bg-navy">
      <CinematicMesh variant="dark" />
      <SectionShell
        id="skills"
        eyebrow="Skills"
        title="Depth across the stack."
        description="Interactive constellation of technologies I use to ship AI-enabled products."
        dark
        className="relative z-10 bg-transparent text-[#f6f5f4]"
      >
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <SkillOrbit />

          <div className="grid gap-4 sm:grid-cols-2">
            {groups.map((group, gi) => (
              <motion.div
                key={group.label}
                custom={gi}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                whileHover={{
                  y: -4,
                  boxShadow: "0 12px 32px rgba(9,127,232,0.15)",
                }}
                className="glass-panel rounded-2xl border border-white/10 p-5"
              >
                <h3
                  className="text-xs font-bold tracking-widest uppercase"
                  style={{ color: group.color }}
                >
                  {group.label}
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <Badge
                      key={item}
                      className="border-white/10 bg-white/10 text-white/90 hover:bg-white/15"
                    >
                      {item}
                    </Badge>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          className="mt-16 flex flex-wrap justify-center gap-3"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          {softSkills.map((s) => (
            <span
              key={s}
              className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-white/70"
            >
              {s}
            </span>
          ))}
        </motion.div>
      </SectionShell>
    </div>
  );
}

"use client";

import { motion } from "framer-motion";
import { skills } from "@/data/profile";
import { SectionShell } from "@/components/ui/section-shell";
import { NeuralLines } from "@/components/visuals/neural-lines";

const allTech = [
  ...skills.languages,
  ...skills.frontend,
  ...skills.backend,
  ...skills.databases,
  ...skills.ai,
];

export function TechLabSection() {
  return (
    <SectionShell
      id="stack"
      eyebrow="Tech Lab"
      title="The stack I ship with."
      description="Technologies orbiting every production decision."
      className="relative overflow-hidden bg-white"
    >
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <div className="relative flex min-h-[280px] items-center justify-center overflow-hidden rounded-3xl border border-black/5 bg-[#02093a] p-8">
          <NeuralLines className="absolute inset-0 h-full w-full opacity-60" />
          <div className="relative z-10 text-center">
            <p className="font-mono text-xs text-[#62aef0]">system.status</p>
            <p className="mt-2 text-3xl font-bold text-white">ONLINE</p>
            <p className="mt-2 text-sm text-white/50">AI · Web · Mobile · Data</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          {allTech.map((tech, i) => (
            <motion.span
              key={tech}
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.03 }}
              whileHover={{
                scale: 1.08,
                boxShadow: "var(--shadow-notion-hover)",
                borderColor: "rgba(9,127,232,0.4)",
              }}
              className="glass-light cursor-default rounded-xl px-4 py-3 text-sm font-semibold"
              data-cursor="pointer"
            >
              {tech}
            </motion.span>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}

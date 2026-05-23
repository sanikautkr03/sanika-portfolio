"use client";

import { motion } from "framer-motion";
import { Brain, GitBranch, Layers, Rocket } from "lucide-react";
import { easings, durations } from "@/lib/motion";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

/** Product snapshot for GlobalCodio — lives in Experience only */
export function ExperienceShowcase() {
  const reduced = usePrefersReducedMotion();

  return (
    <div className="relative h-full min-h-[min(100%,20rem)] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0a1530]">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_0%,rgba(9,127,232,0.35),transparent_55%)]" />
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(98,174,240,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(98,174,240,0.8) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className="relative flex h-full flex-col p-5 md:p-6">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#1aae39]" />
            <span className="font-mono text-[10px] text-white/50">production · medicodio</span>
          </div>
          <GitBranch className="h-3.5 w-3.5 text-[#62aef0]/60" />
        </div>

        <p className="mt-4 text-lg font-semibold tracking-tight text-white">GlobalCodio</p>
        <p className="mt-1 text-xs text-white/55">AI immigration workflow platform</p>

        <div className="mt-6 grid flex-1 grid-cols-3 gap-2">
          {[
            { icon: Brain, label: "AI agents", w: "88%" },
            { icon: Layers, label: "Workflows", w: "72%" },
            { icon: Rocket, label: "Ship", w: "100%" },
          ].map(({ icon: Icon, label, w }, i) => (
            <motion.div
              key={label}
              className="rounded-xl border border-white/10 bg-white/5 p-3"
              initial={reduced ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 + i * 0.1, duration: durations.slow, ease: easings.rise }}
            >
              <Icon className="h-3.5 w-3.5 text-[#62aef0]" />
              <p className="mt-2 text-[9px] font-medium text-white/80">{label}</p>
              <div className="mt-2 h-1 overflow-hidden rounded-full bg-white/10">
                <motion.div
                  className="h-full rounded-full bg-[#097fe8]"
                  initial={{ width: 0 }}
                  whileInView={{ width: w }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + i * 0.12, duration: 0.8, ease: easings.headline }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

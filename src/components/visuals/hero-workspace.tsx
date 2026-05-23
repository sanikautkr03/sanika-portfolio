"use client";

import { motion } from "framer-motion";
import {
  Brain,
  GitBranch,
  Layers,
  Rocket,
  Smartphone,
  Terminal,
} from "lucide-react";
import { NeuralLines } from "./neural-lines";
import { easings, durations, STAGE_PERSPECTIVE } from "@/lib/motion";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

const pipeline = ["Design", "Build", "Ship", "Scale"];

export function HeroWorkspace() {
  const reduced = usePrefersReducedMotion();

  return (
    <motion.div className="relative w-full" style={{ transformPerspective: STAGE_PERSPECTIVE }}>
      <motion.div
        className="absolute -inset-[8%] rounded-[2rem] bg-gradient-to-br from-[#097fe8]/25 via-transparent to-[#ad6ded]/20 blur-3xl"
        animate={reduced ? {} : { opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 6, repeat: Infinity }}
      />

      <div className="relative grid gap-3">
        {/* Main editor window */}
        <motion.div
          className="holographic-border glass-panel overflow-hidden rounded-2xl border border-white/10 shadow-2xl"
          initial={reduced ? false : { opacity: 0, y: 36, rotateX: 8 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ delay: 0.3, duration: durations.cinematic, ease: easings.heroScale }}
        >
          <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
            <span className="h-2.5 w-2.5 rounded-full bg-[#f64932]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#ffb110]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#1aae39]" />
            <span className="ml-2 font-mono text-[10px] text-white/45">
              globalcodio · agents.tsx
            </span>
            <GitBranch className="ml-auto h-3.5 w-3.5 text-[#62aef0]/70" />
          </div>
          <div className="grid gap-3 p-4 sm:grid-cols-3">
            {[
              { icon: Brain, label: "AI Agents", pct: "92%" },
              { icon: Layers, label: "Workflows", pct: "78%" },
              { icon: Rocket, label: "Deploy", pct: "100%" },
            ].map(({ icon: Icon, label, pct }, i) => (
              <motion.div
                key={label}
                className="rounded-xl border border-white/10 bg-white/5 p-3"
                animate={reduced ? {} : { y: [0, -3, 0] }}
                transition={{ duration: 3.5, delay: i * 0.3, repeat: Infinity }}
              >
                <div className="flex items-center gap-2">
                  <Icon className="h-3.5 w-3.5 text-[#62aef0]" />
                  <span className="text-[10px] font-medium text-white/80">{label}</span>
                </div>
                <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-[#097fe8] to-[#62aef0]"
                    initial={{ width: "20%" }}
                    animate={{ width: pct }}
                    transition={{ delay: 0.5 + i * 0.15, duration: 1.2, ease: easings.rise }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
          {/* Terminal */}
          <motion.div
            className="glass-panel holographic-border col-span-1 rounded-xl border border-white/10 p-4 sm:col-span-7"
            initial={reduced ? false : { opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.55, duration: durations.slow, ease: easings.rise }}
          >
            <div className="flex items-center gap-2 text-[#62aef0]">
              <Terminal className="h-3.5 w-3.5" />
              <span className="font-mono text-[10px] text-white/50">deploy pipeline</span>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {pipeline.map((step, i) => (
                <motion.span
                  key={step}
                  className="rounded-md border border-white/10 bg-white/5 px-2 py-1 font-mono text-[9px] text-white/70"
                  initial={reduced ? false : { opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.7 + i * 0.1 }}
                >
                  {i > 0 && <span className="mr-1 text-white/30">→</span>}
                  {step}
                </motion.span>
              ))}
            </div>
          </motion.div>

          {/* Mobile + neural */}
          <motion.div
            className="glass-panel holographic-border relative col-span-1 flex min-h-[8.5rem] flex-col overflow-hidden rounded-xl border border-white/10 sm:col-span-5"
            initial={reduced ? false : { opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.65, duration: durations.slow, ease: easings.rise }}
          >
            <NeuralLines className="absolute inset-0 h-full w-full opacity-70" />
            <div className="relative z-10 flex flex-1 flex-col justify-between p-4">
              <div className="flex items-center gap-2">
                <Smartphone className="h-4 w-4 text-[#ad6ded]" />
                <span className="font-mono text-[10px] text-white/50">App layer</span>
              </div>
              <div className="mx-auto w-[55%] rounded-lg border border-white/15 bg-[#02093a]/80 p-2 shadow-lg">
                <div className="h-1 w-8 rounded-full bg-white/20" />
                <div className="mt-2 space-y-1">
                  <div className="h-1 w-full rounded bg-[#097fe8]/40" />
                  <div className="h-1 w-3/4 rounded bg-white/10" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}

"use client";

import { motion } from "framer-motion";
import { easings, durations } from "@/lib/motion";
import { NeuralLines } from "./neural-lines";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

const codeSnippet = `async function shipFeature() {
  const agents = await orchestrate({
    platform: "GlobalCodio",
    stack: ["Next", "Nest", "PG"],
  });
  return agents.deploy({ env: "prod" });
}`;

const sceneEase = easings.heroScale;
const riseEase = easings.rise;

export function HeroScene() {
  const reduced = usePrefersReducedMotion();

  return (
    <div className="relative w-full max-w-xl lg:max-w-none">
      <motion.div
        className="absolute -inset-[5%] rounded-3xl bg-gradient-to-br from-[#097fe8]/20 via-transparent to-[#ad6ded]/15 blur-2xl"
        animate={reduced ? {} : { opacity: [0.45, 0.75, 0.45] }}
        transition={{ duration: 5, repeat: Infinity }}
      />

      <div className="relative grid gap-4">
        <motion.div
          className="glass-panel overflow-hidden rounded-2xl border border-white/10 p-4 shadow-2xl"
          initial={reduced ? false : { opacity: 0, y: 32, rotateX: 6 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ delay: 0.35, duration: durations.cinematic, ease: sceneEase }}
        >
          <div className="mb-3 flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#f64932]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#ffb110]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#1aae39]" />
            <span className="ml-2 font-mono text-[10px] text-white/40">globalcodio — workflow</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {["Q&A Agent", "Task Router", "Reports"].map((label, i) => (
              <motion.div
                key={label}
                className="rounded-lg border border-white/10 bg-white/5 p-3"
                animate={reduced ? {} : { y: [0, -3, 0] }}
                transition={{ duration: 3.2, delay: i * 0.35, repeat: Infinity }}
              >
                <p className="text-[10px] font-medium text-[#62aef0]">{label}</p>
                <div className="mt-2 h-1.5 w-full rounded-full bg-white/10">
                  <motion.div
                    className="h-full rounded-full bg-[#097fe8]"
                    animate={reduced ? {} : { width: ["28%", "82%", "55%"] }}
                    transition={{ duration: 4, repeat: Infinity, delay: i * 0.25 }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <motion.div
            className="glass-panel rounded-xl border border-white/10 p-4 font-mono text-xs shadow-xl"
            initial={reduced ? false : { opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: durations.slow, ease: riseEase }}
          >
            <p className="text-white/40">sanika@kle-tech ~</p>
            <pre className="mt-2 overflow-hidden text-[#62aef0]/90 leading-relaxed">
              <code>{codeSnippet}</code>
            </pre>
            <motion.span
              className="mt-2 inline-block h-3 w-1.5 bg-[#62aef0]"
              animate={reduced ? {} : { opacity: [1, 0, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            />
          </motion.div>

          <motion.div
            className="glass-panel relative flex min-h-[8rem] items-center justify-center overflow-hidden rounded-xl border border-white/10"
            initial={reduced ? false : { opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.62, duration: durations.slow, ease: riseEase }}
          >
            <NeuralLines className="h-full w-full opacity-80" />
            <p className="absolute bottom-3 left-3 font-mono text-[10px] text-white/50">
              AI orchestration layer
            </p>
          </motion.div>
        </div>

        {[
          { label: "Next.js", x: "-5%", y: "10%", delay: 0 },
          { label: "NestJS", x: "75%", y: "5%", delay: 0.2 },
          { label: "Python", x: "80%", y: "55%", delay: 0.4 },
        ].map((pill) => (
          <motion.span
            key={pill.label}
            className="absolute rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[10px] font-medium text-white/80 backdrop-blur-md"
            style={{ left: pill.x, top: pill.y }}
            animate={reduced ? {} : { y: [0, -6, 0] }}
            transition={{ duration: 4, delay: pill.delay, repeat: Infinity }}
          >
            {pill.label}
          </motion.span>
        ))}
      </div>
    </div>
  );
}

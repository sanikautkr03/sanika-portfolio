"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { profile } from "@/data/profile";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { easings, durations } from "@/lib/motion";

const bootLines = [
  "initializing sanika.dev",
  "loading design system",
  "mounting motion engine",
  "ready.",
];

/** Mitch-inspired sliding blocks + terminal lines — compressed for SWE portfolio */
function MitchLoaderBar() {
  return (
    <div className="mx-auto mt-8 h-[22px] w-full max-w-xs overflow-hidden rounded-md border-2 border-white/20 p-px">
      <div className="relative h-full w-full overflow-hidden rounded">
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="absolute top-0 inline-block h-full w-[9px] bg-gradient-to-b from-[#2838c7] via-[#869ef3] to-[#2838c7]"
            animate={{ x: [-30, 180] }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "linear",
              delay: i * 0.15,
            }}
          />
        ))}
      </div>
    </div>
  );
}

export function LoadingScreen() {
  const [done, setDone] = useState(false);
  const [lineIndex, setLineIndex] = useState(0);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced) {
      setDone(true);
      return;
    }

    const lineTimer = setInterval(() => {
      setLineIndex((i) => Math.min(i + 1, bootLines.length - 1));
    }, 320);
    const doneTimer = setTimeout(() => setDone(true), 2200);
    return () => {
      clearInterval(lineTimer);
      clearTimeout(doneTimer);
    };
  }, [reduced]);

  if (reduced) return null;

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[300] flex items-center justify-center overflow-hidden bg-[#02093a]"
          exit={{ opacity: 0, filter: "blur(6px)" }}
          transition={{ duration: durations.panel, ease: easings.notionExpressive }}
        >
          <div className="noise absolute inset-0" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(9,127,232,0.2),transparent_55%)]" />

          <div className="relative z-10 w-full max-w-md px-8 text-center">
            <motion.div
              className="mx-auto mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-2xl font-bold text-[#02093a] shadow-[var(--glow-blue)]"
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: durations.panel, ease: easings.rise }}
            >
              SU
            </motion.div>

            <motion.h1
              className="text-2xl font-bold tracking-tight text-white md:text-3xl"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: durations.ui }}
            >
              {profile.shortName}
            </motion.h1>

            <div className="mt-8 space-y-2 text-left font-mono text-xs text-[#62aef0]/80">
              {bootLines.slice(0, lineIndex + 1).map((line) => (
                <motion.p
                  key={line}
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: durations.fast }}
                >
                  <span className="text-white/30">{">"}</span> {line}
                </motion.p>
              ))}
            </div>

            <MitchLoaderBar />

            <div className="mx-auto mt-4 h-0.5 w-full max-w-xs overflow-hidden rounded-full bg-white/10">
              <motion.div
                className="h-full bg-gradient-to-r from-[#097fe8] via-[#62aef0] to-[#ad6ded]"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 2, ease: easings.notionExpressive }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

"use client";

import { motion } from "framer-motion";
import { useMemo } from "react";
import { skills } from "@/data/profile";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

const orbitItems = [
  ...skills.frontend,
  ...skills.backend.slice(0, 2),
  "Python",
  "PostgreSQL",
  "MongoDB",
  "TypeScript",
];

export function SkillOrbit() {
  const reduced = usePrefersReducedMotion();
  const items = useMemo(() => orbitItems, []);

  return (
    <div className="relative mx-auto flex aspect-square w-full max-w-md items-center justify-center">
      <div className="absolute inset-0 rounded-full border border-white/10" />
      <div className="absolute inset-[12%] rounded-full border border-dashed border-[#62aef0]/25" />
      <div className="absolute inset-[24%] rounded-full bg-gradient-to-br from-[#097fe8]/20 to-[#ad6ded]/15 blur-xl" />

      <motion.div
        className="relative z-10 flex h-28 w-28 flex-col items-center justify-center rounded-2xl border border-white/15 bg-white/10 backdrop-blur-md"
        animate={
          reduced
            ? {}
            : {
                boxShadow: [
                  "0 0 0 rgba(9,127,232,0)",
                  "0 0 40px rgba(9,127,232,0.35)",
                  "0 0 0 rgba(9,127,232,0)",
                ],
              }
        }
        transition={{ duration: 4, repeat: Infinity }}
      >
        <span className="text-2xl font-bold tracking-tight text-white">SU</span>
        <span className="mt-1 text-[10px] font-medium text-white/50">Full stack</span>
      </motion.div>

      {items.map((label, i) => {
        const angle = (i / items.length) * Math.PI * 2 - Math.PI / 2;
        const radius = 42;
        const x = 50 + Math.cos(angle) * radius;
        const y = 50 + Math.sin(angle) * radius;

        return (
          <motion.div
            key={label}
            className="absolute"
            style={{ left: `${x}%`, top: `${y}%`, transform: "translate(-50%, -50%)" }}
            animate={
              reduced
                ? {}
                : {
                    y: [0, -6, 0],
                  }
            }
            transition={{ duration: 3 + (i % 3), repeat: Infinity, delay: i * 0.15 }}
            whileHover={{ scale: 1.1, zIndex: 20 }}
          >
            <span className="whitespace-nowrap rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white/90 shadow-lg backdrop-blur-md">
              {label}
            </span>
          </motion.div>
        );
      })}

      {!reduced && (
        <motion.div
          className="absolute inset-[12%] rounded-full"
          style={{
            background: "conic-gradient(from 0deg, transparent, rgba(9,127,232,0.15), transparent)",
          }}
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        />
      )}
    </div>
  );
}

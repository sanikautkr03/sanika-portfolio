"use client";

import { motion } from "framer-motion";
import { Keyboard, Smartphone, Terminal } from "lucide-react";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

const floats = [
  {
    icon: Keyboard,
    label: "TypeScript",
    className: "left-[4%] top-[18%]",
    delay: 0,
  },
  {
    icon: Terminal,
    label: "CI/CD",
    className: "right-[6%] top-[22%]",
    delay: 0.35,
  },
  {
    icon: Smartphone,
    label: "Mobile",
    className: "right-[10%] bottom-[28%]",
    delay: 0.7,
  },
] as const;

/** Ambient dev-themed floats — subtle depth, not clutter */
export function FloatingDevElements() {
  const reduced = usePrefersReducedMotion();

  if (reduced) return null;

  return (
    <div className="pointer-events-none absolute inset-0 z-[2] overflow-hidden" aria-hidden>
      {floats.map(({ icon: Icon, label, className, delay }) => (
        <motion.div
          key={label}
          className={`absolute ${className}`}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{
            opacity: [0.35, 0.55, 0.35],
            y: [0, -10, 0],
            scale: 1,
          }}
          transition={{
            opacity: { duration: 5, repeat: Infinity, delay },
            y: { duration: 4.5, repeat: Infinity, ease: "easeInOut", delay },
            scale: { duration: 0.8, delay: 0.2 + delay },
          }}
        >
          <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 backdrop-blur-md">
            <Icon className="h-3.5 w-3.5 text-[#62aef0]" />
            <span className="font-mono text-[10px] text-white/60">{label}</span>
          </div>
        </motion.div>
      ))}

      {/* Soft code grid */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(98,174,240,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(98,174,240,0.5) 1px, transparent 1px)",
          backgroundSize: "clamp(24px, 4vw, 48px) clamp(24px, 4vw, 48px)",
        }}
      />
    </div>
  );
}

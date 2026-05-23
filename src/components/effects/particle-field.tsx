"use client";

import { motion } from "framer-motion";
import { useMemo } from "react";
import { useIsMobile } from "@/hooks/use-is-mobile";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

export function ParticleField({ count = 24 }: { count?: number }) {
  const reduced = usePrefersReducedMotion();
  const isMobile = useIsMobile();
  const effectiveCount = isMobile ? 0 : count;
  const particles = useMemo(
    () =>
      Array.from({ length: effectiveCount }, (_, i) => ({
        id: i,
        x: `${(i * 17) % 100}%`,
        y: `${(i * 23) % 100}%`,
        size: 2 + (i % 3),
        duration: 4 + (i % 5),
        delay: (i % 7) * 0.3,
      })),
    [effectiveCount]
  );

  if (reduced || isMobile) return null;

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {particles.map((p) => (
        <motion.span
          key={p.id}
          className="absolute rounded-full bg-[#62aef0]"
          style={{
            left: p.x,
            top: p.y,
            width: p.size,
            height: p.size,
          }}
          animate={{
            y: [0, -20, 0],
            opacity: [0.15, 0.6, 0.15],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

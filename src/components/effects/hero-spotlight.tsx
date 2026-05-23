"use client";

import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import { useEffect, type RefObject } from "react";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

/** Cursor-following spotlight — Thibaut-style depth, restrained for hero only */
export function HeroSpotlight({ containerRef }: { containerRef: RefObject<HTMLElement | null> }) {
  const reduced = usePrefersReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const background = useMotionTemplate`radial-gradient(600px circle at ${x}px ${y}px, rgba(9,127,232,0.12), transparent 70%)`;

  useEffect(() => {
    if (reduced) return;
    const el = containerRef.current;
    if (!el) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      x.set(e.clientX - rect.left);
      y.set(e.clientY - rect.top);
    };

    el.addEventListener("mousemove", onMove);
    return () => el.removeEventListener("mousemove", onMove);
  }, [containerRef, reduced, x, y]);

  if (reduced) return null;

  return (
    <motion.div
      className="pointer-events-none absolute inset-0 z-[1] opacity-80"
      style={{ background }}
      aria-hidden
    />
  );
}

"use client";

import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import { useEffect } from "react";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

/** Mouse-reactive spotlight + grid — cinematic hero atmosphere */
export function HeroBackground() {
  const reduced = usePrefersReducedMotion();
  const mx = useMotionValue(50);
  const my = useMotionValue(40);

  useEffect(() => {
    if (reduced) return;
    const onMove = (e: MouseEvent) => {
      mx.set((e.clientX / window.innerWidth) * 100);
      my.set((e.clientY / window.innerHeight) * 100);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [reduced, mx, my]);

  const spotlight = useMotionTemplate`radial-gradient(600px circle at ${mx}% ${my}%, rgba(98, 174, 240, 0.18), transparent 65%)`;

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="noise absolute inset-0" />
      <motion.div
        className="absolute inset-0 opacity-80"
        style={{ background: reduced ? undefined : spotlight }}
      />
      <div
        className="absolute inset-0 opacity-[0.15]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(246,245,244,0.06) 1px, transparent 1px),
            linear-gradient(90deg, rgba(246,245,244,0.06) 1px, transparent 1px)
          `,
          backgroundSize: "48px 48px",
        }}
      />
      <div className="absolute -top-1/4 left-1/2 h-[min(80vw,600px)] w-[min(80vw,600px)] -translate-x-1/2 rounded-full bg-[#097fe8]/10 blur-[100px]" />
      <div className="absolute bottom-0 right-0 h-64 w-64 rounded-full bg-[#2a9d99]/10 blur-[80px]" />
      {/* Floating accent dots — brand spectrum */}
      {[
        { x: "12%", y: "22%", c: "#ff83dd", d: 0 },
        { x: "78%", y: "18%", c: "#ffb110", d: 1 },
        { x: "85%", y: "55%", c: "#62aef0", d: 2 },
        { x: "20%", y: "70%", c: "#2a9d99", d: 0.5 },
      ].map((dot, i) => (
        <motion.span
          key={i}
          className="absolute h-2 w-2 rounded-full"
          style={{ left: dot.x, top: dot.y, background: dot.c }}
          animate={reduced ? {} : { y: [0, -12, 0], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 4 + dot.d, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}

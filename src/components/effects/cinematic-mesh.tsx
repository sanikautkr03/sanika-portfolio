"use client";

import { motion } from "framer-motion";
import { useIsMobile } from "@/hooks/use-is-mobile";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { cn } from "@/lib/utils";

/** Layered mesh orbs + grid — cinematic depth without clutter */
export function CinematicMesh({
  className,
  variant = "dark",
}: {
  className?: string;
  variant?: "dark" | "light";
}) {
  const reduced = usePrefersReducedMotion();
  const isMobile = useIsMobile();
  const animateOrbs = !reduced && !isMobile;

  return (
    <div className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)} aria-hidden>
      <div
        className={cn(
          "absolute inset-0 opacity-[0.35]",
          variant === "dark"
            ? "bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(9,127,232,0.35),transparent),radial-gradient(ellipse_60%_40%_at_100%_50%,rgba(173,109,237,0.2),transparent),radial-gradient(ellipse_50%_30%_at_0%_80%,rgba(42,157,153,0.15),transparent)]"
            : "bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(9,127,232,0.12),transparent),radial-gradient(ellipse_60%_40%_at_100%_50%,rgba(173,109,237,0.08),transparent)]"
        )}
      />

      {animateOrbs && (
        <>
          <motion.div
            className="absolute -left-[20%] top-[10%] h-[min(50vw,28rem)] w-[min(50vw,28rem)] rounded-full bg-brand-blue/25 blur-[100px]"
            animate={{ x: [0, 40, 0], y: [0, 30, 0], scale: [1, 1.08, 1] }}
            transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute -right-[15%] bottom-[15%] h-[min(45vw,24rem)] w-[min(45vw,24rem)] rounded-full bg-brand-purple/20 blur-[90px]"
            animate={{ x: [0, -30, 0], y: [0, -20, 0], scale: [1, 1.05, 1] }}
            transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
          />
        </>
      )}

      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(98,174,240,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(98,174,240,0.6) 1px, transparent 1px)",
          backgroundSize: "clamp(32px, 5vw, 64px) clamp(32px, 5vw, 64px)",
          maskImage: "radial-gradient(ellipse 70% 60% at 50% 40%, black, transparent)",
        }}
      />
      <div className="noise absolute inset-0" />
    </div>
  );
}

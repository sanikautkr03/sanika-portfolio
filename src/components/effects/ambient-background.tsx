"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type Variant = "dark" | "light" | "gradient";

export function AmbientBackground({
  variant = "light",
  className,
  showGrid = true,
  showOrbs = true,
}: {
  variant?: Variant;
  className?: string;
  showGrid?: boolean;
  showOrbs?: boolean;
}) {
  const base =
    variant === "dark"
      ? "bg-[#02093a]"
      : variant === "gradient"
        ? "bg-gradient-to-b from-[#02093a] via-[#0a1530] to-[var(--color-surface-soft)]"
        : "bg-[var(--color-surface-soft)]";

  return (
    <div className={cn("pointer-events-none absolute inset-0 overflow-hidden", base, className)}>
      <div className="noise absolute inset-0" />
      {showGrid && (
        <div
          className={cn(
            "absolute inset-0",
            variant === "dark" ? "opacity-[0.12]" : "opacity-[0.06]"
          )}
          style={{
            backgroundImage: `
              linear-gradient(${variant === "dark" ? "rgba(246,245,244,0.08)" : "rgba(0,0,0,0.06)"} 1px, transparent 1px),
              linear-gradient(90deg, ${variant === "dark" ? "rgba(246,245,244,0.08)" : "rgba(0,0,0,0.06)"} 1px, transparent 1px)
            `,
            backgroundSize: "56px 56px",
          }}
        />
      )}
      {showOrbs && (
        <>
          <div className="absolute -top-[20%] left-[10%] h-[min(70vw,520px)] w-[min(70vw,520px)] rounded-full bg-[#097fe8]/15 blur-[100px]" />
          <div className="absolute top-[30%] -right-[10%] h-[min(50vw,400px)] w-[min(50vw,400px)] rounded-full bg-[#ad6ded]/10 blur-[90px]" />
          <div className="absolute bottom-0 left-[30%] h-64 w-64 rounded-full bg-[#2a9d99]/10 blur-[80px]" />
        </>
      )}
      {variant === "dark" &&
        [...Array(6)].map((_, i) => (
          <motion.span
            key={i}
            className="absolute h-1 w-1 rounded-full bg-white/40"
            style={{
              left: `${15 + i * 14}%`,
              top: `${20 + (i % 3) * 25}%`,
            }}
            animate={{ opacity: [0.2, 0.8, 0.2], scale: [1, 1.4, 1] }}
            transition={{ duration: 3 + i * 0.5, repeat: Infinity }}
          />
        ))}
    </div>
  );
}

"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

export function CustomCursor() {
  const reduced = usePrefersReducedMotion();
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 350, damping: 28 });
  const springY = useSpring(y, { stiffness: 350, damping: 28 });

  useEffect(() => {
    if (reduced || typeof window === "undefined") return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    setVisible(true);

    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };

    const onOver = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      setHovering(!!t.closest("a, button, [data-cursor='pointer'], input, textarea"));
    };

    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", onOver);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", onOver);
    };
  }, [reduced, x, y]);

  if (!visible || reduced) return null;

  return (
    <>
      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-[200] hidden md:block"
        style={{ x: springX, y: springY }}
      >
        <motion.div
          animate={{
            width: hovering ? 64 : 10,
            height: hovering ? 64 : 10,
            marginLeft: hovering ? -32 : -5,
            marginTop: hovering ? -32 : -5,
            opacity: hovering ? 0.12 : 0.85,
            borderWidth: hovering ? 1 : 2,
          }}
          transition={{ type: "spring", stiffness: 300, damping: 24 }}
          className="rounded-full border-[#62aef0] bg-[#097fe8] mix-blend-screen"
        />
        {!hovering && (
          <motion.div
            className="absolute left-1/2 top-1/2 h-1 w-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white"
            layoutId="cursor-core"
          />
        )}
      </motion.div>
      {hovering && (
        <motion.div
          className="pointer-events-none fixed top-0 left-0 z-[199] hidden md:block"
          style={{ x: springX, y: springY }}
        >
          <motion.div
            className="h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#097fe8]/20 blur-xl"
            layoutId="cursor-glow"
          />
        </motion.div>
      )}
    </>
  );
}

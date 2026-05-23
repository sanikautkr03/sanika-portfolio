"use client";

import { useEffect, useState } from "react";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

const CHARS = "!<>-_\\/[]{}—=+*^?#________";

export function TextScramble({
  text,
  className,
  duration = 1200,
}: {
  text: string;
  className?: string;
  duration?: number;
}) {
  const reduced = usePrefersReducedMotion();
  const [display, setDisplay] = useState(text);

  useEffect(() => {
    if (reduced) {
      setDisplay(text);
      return;
    }

    let frame = 0;
    const total = Math.ceil(duration / 32);
    const id = setInterval(() => {
      frame++;
      const progress = frame / total;
      setDisplay(
        text
          .split("")
          .map((char, i) => {
            if (char === " ") return " ";
            if (i / text.length < progress) return char;
            return CHARS[Math.floor(Math.random() * CHARS.length)];
          })
          .join("")
      );
      if (frame >= total) {
        clearInterval(id);
        setDisplay(text);
      }
    }, 32);
    return () => clearInterval(id);
  }, [text, duration, reduced]);

  return <span className={className}>{display}</span>;
}

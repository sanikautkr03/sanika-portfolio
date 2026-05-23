"use client";

import { motion } from "framer-motion";

/** Animated SVG neural / API flow lines — AI identity visual */
export function NeuralLines({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 400 300"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <defs>
        <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#097fe8" stopOpacity="0" />
          <stop offset="50%" stopColor="#62aef0" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#ad6ded" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[
        "M40,150 Q120,80 200,150 T360,150",
        "M40,180 Q150,220 220,120 T360,200",
        "M80,100 Q200,200 320,90",
      ].map((d, i) => (
        <motion.path
          key={d}
          d={d}
          stroke="url(#lineGrad)"
          strokeWidth="1.5"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0.3 }}
          animate={{ pathLength: 1, opacity: [0.3, 0.7, 0.3] }}
          transition={{
            pathLength: { duration: 2, delay: i * 0.3 },
            opacity: { duration: 4, repeat: Infinity, delay: i * 0.5 },
          }}
        />
      ))}
      {[
        [40, 150],
        [200, 150],
        [360, 150],
        [220, 120],
        [80, 100],
      ].map(([cx, cy], i) => (
        <motion.circle
          key={`${cx}-${cy}`}
          cx={cx}
          cy={cy}
          r="4"
          fill="#62aef0"
          animate={{ r: [4, 6, 4], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
        />
      ))}
    </svg>
  );
}

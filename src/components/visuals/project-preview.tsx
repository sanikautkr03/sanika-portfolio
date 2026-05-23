"use client";

import { motion } from "framer-motion";
import type { Project } from "@/data/projects";

export function ProjectPreview({ slug }: { slug: Project["slug"] }) {
  switch (slug) {
    case "autonomous-car-v2x":
      return <V2XPreview />;
    case "vital-choice":
      return <MobileAppPreview />;
    case "flight-management":
      return <GraphPreview />;
    default:
      return <DefaultPreview />;
  }
}

function V2XPreview() {
  return (
    <div className="relative h-full min-h-[140px] w-full overflow-hidden rounded-xl bg-gradient-to-br from-[#dcecfa] to-[#e6e0f5] p-4">
      <svg viewBox="0 0 200 100" className="h-full w-full" aria-hidden>
        <motion.path
          d="M20,50 L180,50"
          stroke="#097fe8"
          strokeWidth="2"
          strokeDasharray="4 4"
          animate={{ strokeDashoffset: [0, -16] }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        />
        <motion.circle cx="60" cy="50" r="8" fill="#02093a" animate={{ cx: [60, 140, 60] }} transition={{ duration: 5, repeat: Infinity }} />
        <circle cx="140" cy="50" r="6" fill="#097fe8" opacity="0.6" />
      </svg>
      <p className="absolute bottom-2 right-2 font-mono text-[9px] text-[#097fe8]">V2X stream</p>
    </div>
  );
}

function MobileAppPreview() {
  return (
    <div className="flex h-full min-h-[140px] items-center justify-center">
      <div className="relative h-[130px] w-[70px] rounded-[14px] border-2 border-black/10 bg-white p-1.5 shadow-lg">
        <div className="h-full rounded-[10px] bg-gradient-to-b from-[#d9f3e1] to-white p-2">
          <div className="h-2 w-8 rounded-full bg-[#1aae39]/30" />
          <div className="mt-3 space-y-1.5">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-2 rounded bg-black/5" />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function GraphPreview() {
  return (
    <div className="flex h-full min-h-[140px] items-center justify-center p-4">
      <svg viewBox="0 0 120 80" className="h-full w-full max-h-[100px]" aria-hidden>
        <polyline
          points="20,60 50,30 80,45 100,20"
          fill="none"
          stroke="#097fe8"
          strokeWidth="2"
        />
        {[
          [20, 60],
          [50, 30],
          [80, 45],
          [100, 20],
        ].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="4" fill="#02093a" />
        ))}
      </svg>
    </div>
  );
}

function DefaultPreview() {
  return (
    <div className="flex h-full min-h-[140px] items-center justify-center rounded-xl bg-black/5">
      <span className="font-mono text-xs text-[var(--color-ink-muted)]">preview</span>
    </div>
  );
}

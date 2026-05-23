"use client";

import { motion, useInView, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";
import { achievements } from "@/data/profile";
import { CinematicMesh } from "@/components/effects/cinematic-mesh";

function AnimatedStat({ value, label, sub }: { value: string; label: string; sub: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const num = parseFloat(value);
  const isNum = !Number.isNaN(num);
  const motionVal = useSpring(0, { stiffness: 80, damping: 20 });
  const display = useTransform(motionVal, (v) =>
    isNum ? (value.includes(".") ? v.toFixed(2) : String(Math.round(v))) : value
  );

  useEffect(() => {
    if (inView && isNum) motionVal.set(num);
  }, [inView, isNum, num, motionVal]);

  return (
    <motion.div
      ref={ref}
      className="relative rounded-2xl border border-white/10 bg-white/5 p-6 text-center backdrop-blur-md"
      whileHover={{ y: -4, backgroundColor: "rgba(255,255,255,0.08)" }}
    >
      <motion.p className="text-4xl font-bold tracking-tight md:text-5xl">
        {isNum ? <motion.span>{display}</motion.span> : value}
      </motion.p>
      <p className="mt-2 font-semibold text-white">{label}</p>
      <p className="mt-1 text-sm text-white/50">{sub}</p>
    </motion.div>
  );
}

export function StatsSection() {
  return (
    <section className="relative overflow-hidden bg-navy py-[var(--section-padding)]">
      <CinematicMesh variant="dark" />
      <div className="absolute inset-0 bg-navy/30" />
      <div className="relative z-10 mx-auto grid max-w-[var(--layout-max)] gap-6 px-[clamp(1rem,5vw,2rem)] sm:grid-cols-2 lg:grid-cols-4">
        {achievements.map((a, i) => (
          <motion.div
            key={a.label}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
          >
            <AnimatedStat value={a.value} label={a.label} sub={a.sub} />
          </motion.div>
        ))}
      </div>
    </section>
  );
}

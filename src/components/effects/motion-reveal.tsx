"use client";

import { motion, type MotionProps } from "framer-motion";
import { sectionReveal } from "@/lib/motion";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { cn } from "@/lib/utils";

type Preset = "section" | "fade" | "scale";

const presets = {
  section: sectionReveal,
  fade: {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
  },
  scale: {
    hidden: { opacity: 0, scale: 0.97 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.55, ease: [0.72, 0, 0.19, 0.98] } },
  },
} as const;

export function MotionReveal({
  children,
  className,
  preset = "section",
  delay = 0,
  as = "div",
}: {
  children: React.ReactNode;
  className?: string;
  preset?: Preset;
  delay?: number;
  as?: "div" | "article" | "section";
}) {
  const reduced = usePrefersReducedMotion();
  const Component = motion[as];

  if (reduced) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }

  const variants = presets[preset];

  return (
    <Component
      className={cn("gpu-motion", className)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-8%" }}
      variants={{
        hidden: variants.hidden,
        visible: {
          ...variants.visible,
          transition: {
            ...("transition" in variants.visible ? variants.visible.transition : {}),
            delay,
          },
        },
      }}
    >
      {children}
    </Component>
  );
}

export function MotionStagger({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const reduced = usePrefersReducedMotion();

  if (reduced) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-6%" }}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
      }}
    >
      {children}
    </motion.div>
  );
}

export type StaggerChildProps = MotionProps & { className?: string };

export function MotionStaggerItem({ children, className, ...props }: StaggerChildProps) {
  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0, 0.52, 0.4, 1] } },
      }}
      {...props}
    >
      {children}
    </motion.div>
  );
}

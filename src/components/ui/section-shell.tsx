"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { fadeUp } from "@/lib/motion";

export function SectionShell({
  id,
  eyebrow,
  title,
  description,
  children,
  className,
  dark = false,
}: {
  id: string;
  eyebrow?: string;
  title?: string;
  description?: string;
  children: React.ReactNode;
  className?: string;
  dark?: boolean;
}) {
  return (
    <section
      id={id}
      className={cn(
        "snap-section relative w-full py-[var(--section-padding)]",
        dark ? "bg-[var(--color-navy)] text-[#f6f5f4]" : "bg-[var(--color-surface-soft)]",
        className
      )}
    >
      <div className="mx-auto w-full max-w-[var(--layout-max)] px-[clamp(1rem,7.22vw,1.5rem)]">
        <motion.header
          className="mb-12 max-w-3xl md:mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.1 } },
          }}
        >
          {eyebrow && (
            <motion.p
              variants={fadeUp}
              className={cn(
                "mb-3 text-sm font-medium tracking-wide uppercase",
                dark ? "text-[#62aef0]" : "text-[#097fe8]"
              )}
            >
              {eyebrow}
            </motion.p>
          )}
          {title ? (
            <motion.h2
              variants={fadeUp}
              custom={1}
              className="text-3xl font-semibold tracking-tight md:text-5xl md:leading-[1.1]"
            >
              {title}
            </motion.h2>
          ) : null}
          {description && (
            <motion.p
              variants={fadeUp}
              custom={2}
              className={cn(
                "mt-4 text-lg leading-relaxed",
                dark ? "text-white/70" : "text-[var(--color-ink-muted)]"
              )}
            >
              {description}
            </motion.p>
          )}
        </motion.header>
        {children}
      </div>
    </section>
  );
}

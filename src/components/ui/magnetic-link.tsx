"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useMagnetic } from "@/hooks/use-magnetic";
import { cn } from "@/lib/utils";
import { cloneElement, isValidElement } from "react";

export function MagneticLink({
  href,
  children,
  className,
  external,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
  external?: boolean;
}) {
  const { ref, springX, springY, onMouseMove, onMouseLeave } = useMagnetic(0.2);

  const inner = isValidElement(children)
    ? cloneElement(children as React.ReactElement<{ ref?: unknown }>, {
        ref,
      })
    : children;

  const content = (
    <motion.span
      style={{ x: springX, y: springY, display: "inline-block" }}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className={cn(className)}
    >
      {inner}
    </motion.span>
  );

  if (external) {
    return (
      <a href={href} data-cursor="pointer" className="inline-block">
        {content}
      </a>
    );
  }

  return (
    <Link href={href} data-cursor="pointer" className="inline-block">
      {content}
    </Link>
  );
}

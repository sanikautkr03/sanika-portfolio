"use client";

import { cva, type VariantProps } from "class-variance-authority";
import { motion, type HTMLMotionProps } from "framer-motion";
import { forwardRef } from "react";
import { tactilePress } from "@/lib/motion";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#097fe8]/40 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary:
          "bg-black text-white hover:bg-neutral-800 active:bg-neutral-900 rounded-[4px]",
        secondary:
          "bg-transparent border border-white/40 text-[#f6f5f4] hover:bg-white/10 hover:border-white/70 rounded-[4px]",
        ghost:
          "bg-transparent text-[var(--color-ink)] hover:bg-black/5 rounded-[4px]",
        accent:
          "bg-[#097fe8] text-white hover:bg-[#006dd1] rounded-[4px]",
        outline:
          "border border-black/10 bg-white/80 text-black hover:bg-white rounded-[4px] backdrop-blur-sm",
      },
      size: {
        sm: "h-9 px-3 text-sm",
        md: "h-11 px-5 text-base",
        lg: "h-12 px-6 text-base",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

export interface ButtonProps
  extends HTMLMotionProps<"button">,
    VariantProps<typeof buttonVariants> {}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <motion.button
      ref={ref}
      whileHover={tactilePress.whileHover}
      whileTap={tactilePress.whileTap}
      transition={tactilePress.transition}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  )
);
Button.displayName = "Button";

export { buttonVariants };

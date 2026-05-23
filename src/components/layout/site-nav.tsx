"use client";

import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { profile, navLinks } from "@/data/profile";
import { Button } from "@/components/ui/button";
import { cn, formatMailto } from "@/lib/utils";

export function SiteNav() {
  const [open, setOpen] = useState(false);
  const [onHero, setOnHero] = useState(true);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    setOnHero(y < 320);
  });

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 h-[var(--nav-height)]">
        <motion.div
          className="absolute inset-0 border-b backdrop-blur-md"
          animate={{
            backgroundColor: onHero ? "rgba(2, 9, 58, 0.4)" : "rgba(249, 249, 248, 0.92)",
            borderColor: onHero ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.05)",
          }}
          transition={{ duration: 0.2 }}
        />

        <div className="relative mx-auto flex h-full max-w-[var(--layout-max)] items-center justify-between px-[clamp(1rem,7.22vw,1.5rem)]">
          <Link href="#" className="flex items-center gap-2" data-cursor="pointer">
            <motion.span
              className="flex h-8 w-8 items-center justify-center rounded-[4px] text-sm font-bold"
              animate={{
                backgroundColor: onHero ? "#ffffff" : "#000000",
                color: onHero ? "#02093a" : "#ffffff",
              }}
              whileHover={{ scale: 1.05 }}
            >
              SU
            </motion.span>
            <motion.span
              className="hidden font-semibold sm:inline"
              animate={{ color: onHero ? "#f6f5f4" : "#000000" }}
            >
              {profile.shortName}
            </motion.span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                data-cursor="pointer"
                className={cn(
                  "rounded-[4px] px-3 py-2 text-sm transition-colors",
                  onHero
                    ? "text-white/75 hover:bg-white/10 hover:text-white"
                    : "text-[var(--color-ink-muted)] hover:bg-black/5 hover:text-black"
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <motion.span
              className="hidden items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium md:flex"
              animate={{
                borderColor: onHero ? "rgba(52, 211, 153, 0.4)" : "rgba(16, 185, 129, 0.3)",
                backgroundColor: onHero ? "rgba(16, 185, 129, 0.15)" : "rgba(16, 185, 129, 0.1)",
                color: onHero ? "#6ee7b7" : "#047857",
              }}
            >
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
              Available
            </motion.span>
            <Button
              variant={onHero ? "primary" : "accent"}
              size="sm"
              className={cn("hidden sm:inline-flex", onHero && "bg-white text-black hover:bg-white/90")}
              onClick={() => window.open(formatMailto(profile.email), "_self")}
              data-cursor="pointer"
            >
              Hire me
            </Button>
            <button
              type="button"
              className={cn(
                "flex h-10 w-10 items-center justify-center rounded-[4px] border lg:hidden",
                onHero ? "border-white/20 text-white" : "border-black/10"
              )}
              onClick={() => setOpen(!open)}
              aria-label="Toggle menu"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      <motion.div
        className={cn(
          "fixed inset-0 z-40 bg-[#02093a]/98 pt-[var(--nav-height)] lg:hidden",
          open ? "pointer-events-auto" : "pointer-events-none"
        )}
        initial={false}
        animate={{ opacity: open ? 1 : 0, y: open ? 0 : -20 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      >
        <nav className="flex flex-col gap-2 p-6">
          {navLinks.map((link, i) => (
            <motion.div
              key={link.href}
              initial={{ opacity: 0, x: -12 }}
              animate={open ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: i * 0.05 }}
            >
              <Link
                href={link.href}
                onClick={() => setOpen(false)}
                className="block rounded-[4px] px-4 py-3 text-lg text-[#f6f5f4] hover:bg-white/10"
              >
                {link.label}
              </Link>
            </motion.div>
          ))}
        </nav>
      </motion.div>
    </>
  );
}

"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect } from "react";
import { useLenis } from "@/components/providers/lenis-context";

gsap.registerPlugin(ScrollTrigger);

/** Binds Lenis scroll to ScrollTrigger — Thibaut-style smooth scroll + GSAP scrub */
export function GsapProvider({ children }: { children: React.ReactNode }) {
  const lenis = useLenis();

  useEffect(() => {
    ScrollTrigger.config({ limitCallbacks: true });

    if (!lenis) return;

    const onScroll = () => ScrollTrigger.update();
    lenis.on("scroll", onScroll);

    return () => {
      lenis.off("scroll", onScroll);
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, [lenis]);

  useEffect(() => {
    if (lenis) return;
    return () => ScrollTrigger.getAll().forEach((t) => t.kill());
  }, [lenis]);

  return <>{children}</>;
}

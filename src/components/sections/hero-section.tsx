"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowRight, Sparkles } from "lucide-react";
import { useRef } from "react";
import { profile } from "@/data/profile";
import { githubProfile } from "@/data/github";
import { CinematicMesh } from "@/components/effects/cinematic-mesh";
import { HeroSpotlight } from "@/components/effects/hero-spotlight";
import { ParticleField } from "@/components/effects/particle-field";
import { RoleRotator } from "@/components/effects/role-rotator";
import { TextScramble } from "@/components/effects/text-scramble";
import { Button } from "@/components/ui/button";
import { MagneticLink } from "@/components/ui/magnetic-link";
import { FloatingDevElements } from "@/components/visuals/floating-dev-elements";
import { HeroWorkspace } from "@/components/visuals/hero-workspace";
import { heroRise, heroScale, STAGE_PERSPECTIVE, staggerContainer } from "@/lib/motion";
import { formatMailto } from "@/lib/utils";

export function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0.2]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.96]);

  return (
    <section
      ref={ref}
      id="hero"
      className="section-pinned relative flex min-h-[100dvh] flex-col justify-center overflow-hidden scroll-anchor bg-navy"
    >
      <CinematicMesh variant="dark" />
      <div className="absolute inset-0 bg-navy/40" aria-hidden />
      <ParticleField count={32} />
      <FloatingDevElements />
      <HeroSpotlight containerRef={ref} />

      <motion.div
        className="relative z-10 gpu-motion"
        style={{ y, opacity, scale, transformPerspective: STAGE_PERSPECTIVE }}
      >
        <div className="mx-auto w-full max-w-[var(--layout-max)] px-[clamp(1rem,5vw,2rem)] pt-[calc(var(--nav-height)+1.5rem)] pb-[clamp(5rem,12vh,8rem)]">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-14 xl:gap-20"
          >
            <div className="order-2 lg:order-1 lg:max-w-none">
              <motion.div
                variants={heroRise}
                custom={0}
                className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm text-brand-blue-soft backdrop-blur-md"
              >
                <Sparkles className="h-3.5 w-3.5 shrink-0" />
                <span>{profile.availability}</span>
              </motion.div>

              <motion.p
                variants={heroRise}
                custom={0}
                className="font-mono text-xs tracking-widest text-white/45 uppercase sm:text-sm"
              >
                Software Engineer · AI · Product
              </motion.p>

              <motion.h1
                variants={heroRise}
                custom={1}
                className="mt-5 text-[clamp(2.25rem,5.5vw,4.75rem)] font-bold leading-[1.03] tracking-[-0.035em]"
              >
                I engineer
                <br />
                <RoleRotator />
                <br />
                <span className="text-white/90">
                  that <TextScramble text="ship to production." className="text-white" />
                </span>
              </motion.h1>

              <motion.p
                variants={heroRise}
                custom={2}
                className="mt-6 max-w-lg text-base leading-relaxed text-white/65 md:text-lg"
              >
                {profile.tagline} Building{" "}
                <span className="font-medium text-white">GlobalCodio</span> at Medicodio AI —
                full-stack, client-facing, AI-native delivery.
              </motion.p>

              <motion.div
                variants={heroRise}
                custom={3}
                className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
              >
                <MagneticLink href="#projects">
                  <Button
                    size="lg"
                    className="glow-ring w-full bg-white text-black hover:bg-white/95 sm:w-auto"
                  >
                    View case studies
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </MagneticLink>
                <MagneticLink href={githubProfile.url} external>
                  <Button variant="secondary" size="lg" className="w-full sm:w-auto">
                    GitHub
                  </Button>
                </MagneticLink>
                <MagneticLink href="#contact">
                  <Button variant="secondary" size="lg" className="w-full sm:w-auto">
                    Hire me
                  </Button>
                </MagneticLink>
              </motion.div>

              <motion.div
                variants={heroRise}
                custom={4}
                className="mt-12 grid grid-cols-3 gap-4 border-t border-white/10 pt-8 sm:gap-8"
              >
                {[
                  { v: "9.19", l: "CGPA", sub: "KLE Tech" },
                  { v: "2", l: "Research", sub: "Papers" },
                  { v: "4+", l: "Projects", sub: "Shipped" },
                ].map((s) => (
                  <div key={s.l}>
                    <p className="text-[clamp(1.5rem,4vw,2rem)] font-bold text-white">{s.v}</p>
                    <p className="text-[10px] font-medium tracking-wider text-white/50 uppercase">
                      {s.l}
                    </p>
                    <p className="mt-0.5 hidden text-[10px] text-white/35 sm:block">{s.sub}</p>
                  </div>
                ))}
              </motion.div>
            </div>

            <motion.div
              variants={heroScale}
              className="order-1 lg:order-2"
              style={{ transformPerspective: STAGE_PERSPECTIVE }}
            >
              <HeroWorkspace />
            </motion.div>
          </motion.div>

          <motion.a
            href="#capabilities"
            className="absolute bottom-[clamp(1rem,4vh,2rem)] left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-xs text-white/35"
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            data-cursor="pointer"
          >
            <span className="tracking-widest uppercase">Scroll</span>
            <ArrowDown className="h-4 w-4" />
          </motion.a>
        </div>
      </motion.div>
    </section>
  );
}

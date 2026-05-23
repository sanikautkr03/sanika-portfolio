/**
 * Curated motion system — blends Thibaut (scroll/appear/hover depth) with
 * Mitch (short UI beats, loader discipline). Timings shortened for an
 * engineer portfolio: confident, not theatrical.
 */

/** Thibaut-derived easings (from thibaut_motion_system.md) */
export const easings = {
  notionQuint: [0.86, 0, 0.07, 1] as const,
  notionExpressive: [0.16, 1, 0.3, 1] as const,
  smoothOut: [0.45, 0, 0.55, 1] as const,
  cubicApple: [0.645, 0.045, 0.355, 1] as const,
  /** Hero scale-in */
  heroScale: [0, 0.43, 0.2, 1] as const,
  /** Rise from below */
  rise: [0.72, 0, 0.19, 0.98] as const,
  /** Headline / section titles */
  headline: [0, 0.52, 0.4, 1] as const,
  /** Panel fades (Mitch-adjacent) */
  panel: [0.45, 0, 0.55, 1] as const,
};

export const durations = {
  instant: 0.13,
  fast: 0.2,
  base: 0.25,
  ui: 0.3,
  panel: 0.5,
  slow: 0.6,
  hero: 0.9,
  cinematic: 1.1,
};

export const stagger = {
  tight: 0.04,
  base: 0.08,
  relaxed: 0.12,
  childrenDelay: 0.12,
};

/** Framer Motion cubic-bezier type */
export type MotionEase = readonly [number, number, number, number];

export const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * stagger.base,
      duration: durations.slow,
      ease: easings.notionExpressive,
    },
  }),
};

export const staggerContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: stagger.base, delayChildren: stagger.childrenDelay },
  },
};

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: durations.slow, ease: easings.notionExpressive },
  },
};

/** Thibaut hero rise — compressed for SWE portfolio */
export const heroRise = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.06,
      duration: durations.hero,
      ease: easings.rise,
    },
  }),
};

/** Thibaut perspective scale — hero visual column */
export const heroScale = {
  hidden: {
    opacity: 0.6,
    scale: 0.92,
  },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      delay: 0.28,
      duration: durations.cinematic,
      ease: easings.heroScale,
    },
  },
};

/** Section enter — editorial scroll rhythm */
export const sectionReveal = {
  hidden: { opacity: 0, y: 36 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: durations.hero, ease: easings.headline },
  },
};

/** Mitch-style micro press (Thibaut variant nudge) */
export const tactilePress = {
  whileHover: { y: -1 },
  whileTap: { y: 0, scale: 0.98 },
  transition: { type: "spring" as const, stiffness: 400, damping: 28 },
};

/** Framer Motion 3D stage — use as transformPerspective prop */
export const STAGE_PERSPECTIVE = 1200;

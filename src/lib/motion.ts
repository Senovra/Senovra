import type { Transition, Variants } from "motion/react";

/** Shared easing and timing so every animation feels like the same hand. */
export const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];
export const EASE_IN_OUT: [number, number, number, number] = [0.76, 0, 0.24, 1];

export const DURATION = {
  fast: 0.25,
  base: 0.6,
  slow: 0.9,
  cinematic: 1.2,
} as const;

export const transitionBase: Transition = { duration: DURATION.base, ease: EASE_OUT };
export const transitionSlow: Transition = { duration: DURATION.slow, ease: EASE_OUT };

/** Scroll-reveal trigger: animate once when ~20% is visible. */
export const VIEWPORT_ONCE = { once: true, amount: 0.2 } as const;

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: transitionBase },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: transitionBase },
};

/** Text sliding up out of a clipped line (used by headings). */
export const maskUp: Variants = {
  hidden: { y: "110%" },
  visible: { y: "0%", transition: transitionSlow },
};

export const staggerContainer = (stagger = 0.08, delay = 0): Variants => ({
  hidden: {},
  visible: { transition: { staggerChildren: stagger, delayChildren: delay } },
});
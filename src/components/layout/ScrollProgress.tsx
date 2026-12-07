"use client";

import { motion, useScroll, useSpring } from "motion/react";

/** Thin gradient bar at the very top showing how far down the page you are. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.3 });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-[90] h-[2px] origin-left bg-[linear-gradient(90deg,#f5c27a,#f39bb3,#a78bfa)]"
      style={{ scaleX }}
    />
  );
}
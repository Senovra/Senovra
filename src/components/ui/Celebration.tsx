"use client";

import { motion, useReducedMotion } from "motion/react";
import { EASE_OUT } from "@/lib/motion";

const COLORS = ["#f5c27a", "#f39bb3", "#a78bfa", "#5fd4c0"];

const SPARKS = Array.from({ length: 16 }, (_, index) => {
  const angle = (index / 16) * Math.PI * 2 + (index % 2 ? 0.12 : 0);
  const distance = 78 + (index % 3) * 20;
  return {
    x: Math.cos(angle) * distance,
    y: Math.sin(angle) * distance,
    size: 5 + (index % 3) * 2,
    color: COLORS[index % COLORS.length],
    delay: 0.45 + (index % 4) * 0.03,
    round: index % 2 === 0,
  };
});

/**
 * A gold ring that draws itself, a tick that follows, and a burst of coloured
 * sparkles. With reduced motion switched on, only the finished tick is shown.
 */
export function Celebration() {
  const reduce = useReducedMotion();

  return (
    <div className="relative mx-auto flex size-32 items-center justify-center" aria-hidden="true">
      {!reduce && (
        <motion.span
          className="absolute inset-0 rounded-full"
          style={{ background: "radial-gradient(closest-side, rgba(245,194,122,0.45), transparent)" }}
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: [0.5, 1.4], opacity: [0, 0.9, 0] }}
          transition={{ duration: 1.4, delay: 0.35, ease: "easeOut" }}
        />
      )}

      <svg viewBox="0 0 100 100" className="relative size-24">
        <defs>
          <linearGradient id="celebration-gradient" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#f5c27a" />
            <stop offset="0.55" stopColor="#f39bb3" />
            <stop offset="1" stopColor="#a78bfa" />
          </linearGradient>
        </defs>
        <motion.circle
          cx="50"
          cy="50"
          r="42"
          transform="rotate(-90 50 50)"
          fill="none"
          stroke="url(#celebration-gradient)"
          strokeWidth="3"
          strokeLinecap="round"
          initial={reduce ? false : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.7, ease: EASE_OUT }}
        />
        <motion.path
          d="M32 52l12 12 24-26"
          fill="none"
          stroke="url(#celebration-gradient)"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={reduce ? false : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.5, delay: 0.45, ease: EASE_OUT }}
        />
      </svg>

      {!reduce &&
        SPARKS.map((spark, index) => (
          <motion.span
            key={index}
            className={`absolute left-1/2 top-1/2 ${spark.round ? "rounded-full" : "rotate-45 rounded-[1px]"}`}
            style={{
              width: spark.size,
              height: spark.size,
              marginLeft: -spark.size / 2,
              marginTop: -spark.size / 2,
              background: spark.color,
            }}
            initial={{ x: 0, y: 0, scale: 0, opacity: 0 }}
            animate={{ x: spark.x, y: spark.y, scale: [0, 1, 0.5], opacity: [0, 1, 0] }}
            transition={{ duration: 1.2, delay: spark.delay, ease: EASE_OUT }}
          />
        ))}
    </div>
  );
}
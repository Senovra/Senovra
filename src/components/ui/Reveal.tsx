"use client";

import { motion, type Variants } from "motion/react";
import { useMemo, type ReactNode } from "react";
import { useSiteReady } from "@/hooks/useSiteReady";
import { DURATION, EASE_OUT, VIEWPORT_ONCE } from "@/lib/motion";
import { cn } from "@/lib/utils";

type RevealVariant = "up" | "fade" | "mask";

interface RevealProps {
  children: ReactNode;
  variant?: RevealVariant;
  delay?: number;
  /** Animate as soon as the loader lifts, instead of on scroll. Use in page openers. */
  immediate?: boolean;
  className?: string;
  /** Only for variant="mask": classes for the sliding inner element. */
  innerClassName?: string;
}

function buildVariants(variant: RevealVariant, delay: number): Variants {
  const transition = {
    duration: variant === "fade" ? DURATION.base : DURATION.slow,
    ease: EASE_OUT,
    delay,
  };
  if (variant === "mask") return { hidden: { y: "110%" }, visible: { y: "0%", transition } };
  if (variant === "fade") return { hidden: { opacity: 0 }, visible: { opacity: 1, transition } };
  return { hidden: { opacity: 0, y: 28 }, visible: { opacity: 1, y: 0, transition } };
}

/** Scroll-triggered reveal. Plays once. Reduced-motion users get a simple fade. */
export function Reveal({
  children,
  variant = "up",
  delay = 0,
  immediate = false,
  className,
  innerClassName,
}: RevealProps) {
  const ready = useSiteReady();
  const variants = useMemo(() => buildVariants(variant, delay), [variant, delay]);

  const trigger = immediate
    ? { animate: ready ? "visible" : "hidden" }
    : { whileInView: "visible", viewport: VIEWPORT_ONCE };

  if (variant === "mask") {
    return (
      <div className={cn("overflow-hidden", className)}>
        <motion.div className={innerClassName} variants={variants} initial="hidden" {...trigger}>
          {children}
        </motion.div>
      </div>
    );
  }

  return (
    <motion.div className={className} variants={variants} initial="hidden" {...trigger}>
      {children}
    </motion.div>
  );
}
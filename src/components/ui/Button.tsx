"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import type { PointerEvent, ReactNode } from "react";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { useFinePointer } from "@/hooks/useFinePointer";
import { cn } from "@/lib/utils";

export function ArrowIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="square"
      aria-hidden="true"
      className={className}
    >
      <path d="M2 8h11M9 3.5 13.5 8 9 12.5" />
    </svg>
  );
}

interface ButtonProps {
  children: ReactNode;
  href?: string;
  /** Word shown on the page wipe when this button navigates. */
  label?: string;
  variant?: "primary" | "ghost";
  type?: "button" | "submit";
  disabled?: boolean;
  onClick?: () => void;
  className?: string;
  icon?: boolean;
  fullWidth?: boolean;
}

const base =
  "group relative isolate inline-flex items-center justify-center gap-3 overflow-hidden rounded-full px-6 py-3.5 font-mono text-[0.72rem] uppercase tracking-[0.14em] transition-[box-shadow,color,background-color,border-color] duration-500 disabled:pointer-events-none disabled:opacity-50 after:absolute after:inset-y-0 after:-left-1/2 after:w-1/2 after:-skew-x-12 after:bg-white/30 after:transition-transform after:duration-700 after:ease-[var(--ease-expo)] after:-translate-x-[160%] hover:after:translate-x-[440%] focus-visible:after:translate-x-[440%]";

const variants = {
  primary:
    "bg-[linear-gradient(100deg,#f5c27a,#f39bb3_55%,#a78bfa)] text-ink shadow-[0_12px_32px_-12px_rgb(242_184_114/0.6)] hover:shadow-[0_16px_44px_-10px_rgb(243_155_179/0.7)]",
  ghost: "glass text-paper hover:border-accent/60 hover:bg-white/10",
} as const;

/** Pill button / link with a warm gradient, a light sweep, a sliding arrow and a magnetic pull. */
export function Button({
  children,
  href,
  label,
  variant = "primary",
  type = "button",
  disabled,
  onClick,
  className,
  icon = true,
  fullWidth = false,
}: ButtonProps) {
  const fine = useFinePointer();
  const reduceMotion = useReducedMotion();
  const magnetic = fine && !reduceMotion;

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 220, damping: 18, mass: 0.4 });
  const y = useSpring(my, { stiffness: 220, damping: 18, mass: 0.4 });

  const onMove = (event: PointerEvent<HTMLSpanElement>) => {
    if (!magnetic) return;
    const rect = event.currentTarget.getBoundingClientRect();
    mx.set((event.clientX - (rect.left + rect.width / 2)) * 0.2);
    my.set((event.clientY - (rect.top + rect.height / 2)) * 0.3);
  };

  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  const classes = cn(base, variants[variant], fullWidth && "w-full", className);

  const content = (
    <>
      <span>{children}</span>
      {icon && (
        <span className="relative inline-flex size-4 overflow-hidden" aria-hidden="true">
          <ArrowIcon className="transition-transform duration-500 ease-[var(--ease-expo)] group-hover:translate-x-full" />
          <ArrowIcon className="absolute inset-0 -translate-x-full transition-transform duration-500 ease-[var(--ease-expo)] group-hover:translate-x-0" />
        </span>
      )}
    </>
  );

  const element = href ? (
    <TransitionLink href={href} label={label} className={classes} onClick={onClick}>
      {content}
    </TransitionLink>
  ) : (
    <button type={type} disabled={disabled} onClick={onClick} className={classes}>
      {content}
    </button>
  );

  return (
    <motion.span
      className={cn("inline-flex", fullWidth && "flex w-full")}
      style={magnetic ? { x, y } : undefined}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
    >
      {element}
    </motion.span>
  );
}
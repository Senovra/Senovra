"use client";

import {
  useRef,
  type CSSProperties,
  type ElementType,
  type HTMLAttributes,
  type PointerEvent,
  type ReactNode,
} from "react";
import { cn } from "@/lib/utils";

export type Tone = "gold" | "rose" | "violet" | "teal" | "sky";

/** Main colour and partner colour (space-separated RGB) for each tone. */
export const TONES: Record<Tone, readonly [string, string]> = {
  gold: ["242 184 114", "244 140 160"],
  rose: ["244 140 160", "242 184 114"],
  violet: ["167 139 250", "244 160 190"],
  teal: ["94 212 192", "167 139 250"],
  sky: ["125 190 250", "167 139 250"],
};

interface GlassProps extends HTMLAttributes<HTMLElement> {
  as?: ElementType;
  /** glass = frosted card, strong = deeper frosted panel, flat = no surface (glow only). */
  variant?: "glass" | "strong" | "flat";
  /** Pointer-following glow and a lit edge. */
  spotlight?: boolean;
  /** Warm gradient outline. */
  outline?: boolean;
  /** Colour of the glow. Without it the card uses its section's colour. */
  tone?: Tone;
  /** Rise gently on hover. Default: on for standard cards. */
  lift?: boolean;
  /** Clip children to the card shape. Turn off to let a badge sit over the edge. */
  clip?: boolean;
  children?: ReactNode;
}

/** Frosted-glass surface that responds to the pointer: a gliding glow, a lit edge and a gentle lift. */
export function Glass({
  as: Tag = "div",
  variant = "glass",
  spotlight = true,
  outline = false,
  tone,
  lift,
  clip = true,
  className,
  style,
  children,
  onPointerMove,
  ...rest
}: GlassProps) {
  const ref = useRef<HTMLElement>(null);
  const canLift = lift ?? (variant === "glass" && spotlight);

  const handleMove = (event: PointerEvent<HTMLElement>) => {
    onPointerMove?.(event);
    const element = ref.current;
    if (!element) return;
    const rect = element.getBoundingClientRect();
    element.style.setProperty("--sx", `${event.clientX - rect.left}px`);
    element.style.setProperty("--sy", `${event.clientY - rect.top}px`);
  };

  const toneStyle = tone
    ? ({ "--tone": TONES[tone][0], "--tone-2": TONES[tone][1] } as CSSProperties)
    : undefined;

  return (
    <Tag
      ref={ref}
      onPointerMove={spotlight ? handleMove : onPointerMove}
      style={{ ...toneStyle, ...style }}
      className={cn(
        "group/glass relative",
        clip && "overflow-hidden",
        variant === "glass" && "glass",
        variant === "strong" && "glass-strong",
        outline && "gradient-border",
        spotlight && "glass-track",
        canLift && "glass-lift",
        className,
      )}
      {...rest}
    >
      {children}
      {spotlight && (
        <>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-700 ease-out group-hover/glass:opacity-100"
            style={{
              background:
                "radial-gradient(340px circle at var(--sx, 50%) var(--sy, 50%), rgb(var(--tone, 167 139 250) / 0.16), transparent 62%)",
            }}
          />
          <span
            aria-hidden="true"
            className="glass-edge opacity-0 transition-opacity duration-700 ease-out group-hover/glass:opacity-100 group-focus-within/glass:opacity-100"
          />
        </>
      )}
    </Tag>
  );
}
"use client";

import { motion } from "motion/react";
import { Fragment, type ReactNode } from "react";
import { useSiteReady } from "@/hooks/useSiteReady";
import { DURATION, EASE_OUT, VIEWPORT_ONCE } from "@/lib/motion";

type HeadingTag = "h1" | "h2" | "h3" | "p" | "div";

interface SplitHeadingProps {
  /**
   * Headline text. Use "\n" for a new line and *asterisks* for a gradient word:
   * "Selected *work*" or "Have a project\nin *mind?*"
   */
  text: string;
  as?: HeadingTag;
  className?: string;
  /** Animate when the loader lifts instead of on scroll. Use in page openers. */
  immediate?: boolean;
  delay?: number;
  stagger?: number;
}

function renderAccent(line: string): ReactNode {
  return line.split("*").map((part, index) =>
    index % 2 === 1 ? (
      <span key={index} className="text-gradient">
        {part}
      </span>
    ) : (
      <Fragment key={index}>{part}</Fragment>
    ),
  );
}

/** Headline whose lines slide up out of a mask, one after another. */
export function SplitHeading({
  text,
  as: Tag = "h2",
  className,
  immediate = false,
  delay = 0,
  stagger = 0.09,
}: SplitHeadingProps) {
  const ready = useSiteReady();
  const lines = text.split("\n");

  return (
    <Tag className={className}>
      {lines.map((line, index) => (
        <Fragment key={index}>
          <span className="-mb-[0.14em] -mt-[0.06em] block overflow-hidden pb-[0.14em] pt-[0.06em]">
            <motion.span
              className="block"
              initial={{ y: "112%" }}
              {...(immediate
                ? { animate: { y: ready ? "0%" : "112%" } }
                : { whileInView: { y: "0%" }, viewport: VIEWPORT_ONCE })}
              transition={{ duration: DURATION.cinematic, ease: EASE_OUT, delay: delay + index * stagger }}
            >
              {renderAccent(line)}
            </motion.span>
          </span>{" "}
        </Fragment>
      ))}
    </Tag>
  );
}
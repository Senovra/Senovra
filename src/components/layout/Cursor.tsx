"use client";

import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { useEffect, useState } from "react";
import { useFinePointer } from "@/hooks/useFinePointer";
import { EASE_OUT } from "@/lib/motion";

type Mode = "default" | "link" | "label" | "text";

const INTERACTIVE = "a, button, [role='button'], [role='tab'], summary, label";
const TEXT_FIELDS = "input, textarea, select";
/** Elements that carry a label for the cursor. The page itself (<html>) is excluded: it uses data-cursor="on" as a switch. */
const LABELLED = "[data-cursor]:not(html)";

/**
 * Cursor for mouse devices only: a small crisp dot and a thin ring that trails
 * behind it. Over links the ring opens and turns gold. Over elements marked
 * data-cursor="View" a small gold label appears beside it. Hidden over text
 * fields, on touch screens and when reduced motion is on.
 */
export function Cursor() {
  const finePointer = useFinePointer();
  const reduceMotion = useReducedMotion();
  const enabled = finePointer && !reduceMotion;

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 420, damping: 34, mass: 0.5 });
  const ringY = useSpring(y, { stiffness: 420, damping: 34, mass: 0.5 });

  const [mode, setMode] = useState<Mode>("default");
  const [label, setLabel] = useState("");
  const [inside, setInside] = useState(false);
  const [pressed, setPressed] = useState(false);

  useEffect(() => {
    if (!enabled) return;
    const root = document.documentElement;
    root.dataset.cursor = "on";

    const onMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      x.set(event.clientX);
      y.set(event.clientY);
      setInside(true);
    };

    const onOver = (event: PointerEvent) => {
      const element = event.target as Element | null;
      if (!element || typeof element.closest !== "function") return;

      if (element.closest(TEXT_FIELDS)) {
        setMode("text");
        setLabel("");
        return;
      }
      const labelled = element.closest<HTMLElement>(LABELLED);
      if (labelled) {
        const text = labelled.dataset.cursor ?? "";
        setMode(text ? "label" : "link");
        setLabel(text);
        return;
      }
      if (element.closest(INTERACTIVE)) {
        setMode("link");
        setLabel("");
        return;
      }
      setMode("default");
      setLabel("");
    };

    const onLeave = () => setInside(false);
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver);
    root.addEventListener("mouseleave", onLeave);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);

    return () => {
      delete root.dataset.cursor;
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      root.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  const visible = inside && mode !== "text";
  const ringSize = mode === "link" ? 52 : mode === "label" ? 44 : 34;
  const accent = mode === "link" || mode === "label";

  return (
    <>
      {/* Dot: follows the pointer exactly and adapts to any background. */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[121] mix-blend-difference"
        style={{ x, y }}
      >
        <motion.span
          className="block size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white"
          animate={{ opacity: visible ? 1 : 0, scale: pressed ? 0.6 : accent ? 0.55 : 1 }}
          transition={{ duration: 0.25, ease: EASE_OUT }}
        />
      </motion.div>

      {/* Ring: a thin line that trails behind. */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[120]"
        style={{ x: ringX, y: ringY }}
      >
        <motion.div
          className="-translate-x-1/2 -translate-y-1/2 rounded-full border"
          animate={{
            width: ringSize,
            height: ringSize,
            opacity: visible ? 1 : 0,
            scale: pressed ? 0.88 : 1,
            borderColor: accent ? "rgba(242,184,114,0.9)" : "rgba(243,240,247,0.45)",
          }}
          transition={{ duration: 0.4, ease: EASE_OUT }}
        />
        <AnimatePresence>
          {visible && mode === "label" && label && (
            <motion.span
              key={label}
              className="absolute left-7 top-5 whitespace-nowrap rounded-full bg-accent px-3 py-1.5 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-ink shadow-[0_8px_20px_-8px_rgba(0,0,0,0.6)]"
              initial={{ opacity: 0, scale: 0.8, x: -6 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.25, ease: EASE_OUT }}
            >
              {label}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>
    </>
  );
}
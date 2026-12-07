"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, type CSSProperties } from "react";
import { useFinePointer } from "@/hooks/useFinePointer";

/**
 * The page backdrop: deep indigo-navy with soft violet, rose, gold and blue
 * glows, a faint honeycomb lattice (from the globe) that lights up in gold
 * around your pointer, and a touch of grain. The glows drift slowly and shift
 * as you scroll, so the colour of the page changes as you move through it.
 */
export function AmbientBackground() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion() ?? false;
  const fine = useFinePointer();
  const { scrollY } = useScroll();

  const violetY = useTransform(scrollY, [0, 4000], [0, -320]);
  const roseY = useTransform(scrollY, [0, 4000], [0, 280]);
  const goldY = useTransform(scrollY, [0, 4000], [0, -200]);
  const tealY = useTransform(scrollY, [0, 4000], [0, 160]);

  useEffect(() => {
    const element = ref.current;
    if (!element || !fine || reduce) return;

    let frame = 0;
    let x = window.innerWidth / 2;
    let y = window.innerHeight * 0.3;

    const apply = () => {
      frame = 0;
      element.style.setProperty("--mx", `${x}px`);
      element.style.setProperty("--my", `${y}px`);
    };

    const onMove = (event: PointerEvent) => {
      x = event.clientX;
      y = event.clientY;
      if (!frame) frame = window.requestAnimationFrame(apply);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [fine, reduce]);

  const pointerMask =
    "radial-gradient(240px circle at var(--mx, 50%) var(--my, 30%), #000, transparent 70%)";

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      style={{ "--mx": "50%", "--my": "30%" } as CSSProperties}
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 80% at 50% -10%, #1d1654 0%, transparent 60%), linear-gradient(180deg, #080a2a 0%, #0c0c36 55%, #080a2a 100%)",
        }}
      />

      <motion.div
        className="drift-a absolute -left-[18%] -top-[22%] h-[75vmax] w-[75vmax] rounded-full"
        style={{
          y: reduce ? 0 : violetY,
          background: "radial-gradient(closest-side, rgb(139 92 246 / 0.36), transparent 72%)",
        }}
      />
      <motion.div
        className="drift-b absolute -right-[22%] top-[6%] h-[70vmax] w-[70vmax] rounded-full"
        style={{
          y: reduce ? 0 : roseY,
          background: "radial-gradient(closest-side, rgb(236 100 160 / 0.24), transparent 72%)",
        }}
      />
      <motion.div
        className="drift-c absolute -bottom-[30%] left-[10%] h-[65vmax] w-[65vmax] rounded-full"
        style={{
          y: reduce ? 0 : goldY,
          background: "radial-gradient(closest-side, rgb(245 176 100 / 0.18), transparent 72%)",
        }}
      />
      <motion.div
        className="drift-a absolute left-[45%] top-[40%] h-[45vmax] w-[45vmax] rounded-full"
        style={{
          y: reduce ? 0 : tealY,
          background: "radial-gradient(closest-side, rgb(45 190 170 / 0.1), transparent 72%)",
        }}
      />

      <div
        className="hex-lattice absolute inset-0 opacity-[0.07]"
        style={{
          WebkitMaskImage: "linear-gradient(180deg, #000, transparent 85%)",
          maskImage: "linear-gradient(180deg, #000, transparent 85%)",
        }}
      />
      {fine && !reduce && (
        <div
          className="hex-lattice-warm absolute inset-0 opacity-[0.5]"
          style={{ WebkitMaskImage: pointerMask, maskImage: pointerMask }}
        />
      )}

      <div className="noise absolute inset-0 opacity-[0.045]" />
      <div
        className="absolute inset-0"
        style={{ background: "radial-gradient(120% 90% at 50% 50%, transparent 55%, rgb(4 4 20 / 0.65) 100%)" }}
      />
    </div>
  );
}
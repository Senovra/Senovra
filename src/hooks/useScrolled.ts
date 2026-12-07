"use client";

import { useEffect, useRef, useState } from "react";

export interface ScrollState {
  scrolled: boolean;
  direction: "up" | "down";
}

/** Tracks whether the page has scrolled and which way, for the header. */
export function useScrolled(threshold = 24): ScrollState {
  const [state, setState] = useState<ScrollState>({ scrolled: false, direction: "up" });
  const lastY = useRef(0);
  const ticking = useRef(false);

  useEffect(() => {
    lastY.current = window.scrollY;

    const update = () => {
      const y = window.scrollY;
      const delta = y - lastY.current;
      const scrolled = y > threshold;
      const moved: ScrollState["direction"] | null =
        Math.abs(delta) < 6 ? null : delta > 0 ? "down" : "up";

      setState((prev) => {
        const direction = moved ?? prev.direction;
        if (prev.scrolled === scrolled && prev.direction === direction) return prev;
        return { scrolled, direction };
      });

      if (moved) lastY.current = y;
      ticking.current = false;
    };

    const onScroll = () => {
      if (ticking.current) return;
      ticking.current = true;
      window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);

  return state;
}
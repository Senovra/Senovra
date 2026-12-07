"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { assets } from "@/config/cloudinary-assets";
import { siteConfig } from "@/config/site";
import { useLockBodyScroll } from "@/hooks/useLockBodyScroll";
import { useSessionFlag } from "@/hooks/useSessionFlag";
import { markSiteReady } from "@/hooks/useSiteReady";
import { hasAsset, imageUrl } from "@/lib/cloudinary";
import { EASE_IN_OUT, EASE_OUT } from "@/lib/motion";

export const LOADER_SESSION_KEY = "senovra:loader";

/** In production (and when enabled in site.ts) the loader plays once per visit. In development it plays on every reload. */
const SKIP_ENABLED = process.env.NODE_ENV === "production" && siteConfig.loader.oncePerSession;

const LETTERS = siteConfig.name.toUpperCase().split("");
const STAGGER = 0.085;
const FILL = 0.5;
const WORD_DURATION = (LETTERS.length - 1) * STAGGER + 0.1 + FILL;

type Phase = "intro" | "exit" | "done";

interface LetterProps {
  char: string;
  index: number;
  go: boolean;
  still: boolean;
  last: boolean;
  onLast: () => void;
}

/** One letter: it appears as an outline, then colour fills it from the bottom up. */
function LoaderLetter({ char, index, go, still, last, onLast }: LetterProps) {
  return (
    <span className="relative inline-block">
      <motion.span
        aria-hidden="true"
        className="loader-outline block"
        initial={{ opacity: still ? 1 : 0, y: still ? 0 : 12 }}
        animate={go ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: 0.3, ease: EASE_OUT, delay: index * STAGGER }}
      >
        {char}
      </motion.span>
      <motion.span
        aria-hidden="true"
        className="text-gradient-brand absolute inset-0 block"
        style={{
          backgroundSize: `${LETTERS.length * 100}% 100%`,
          backgroundPosition: `${(index / (LETTERS.length - 1)) * 100}% 50%`,
        }}
        initial={{ clipPath: still ? "inset(0% 0 0 0)" : "inset(100% 0 0 0)" }}
        animate={go ? { clipPath: "inset(0% 0 0 0)" } : undefined}
        transition={{ duration: FILL, ease: EASE_OUT, delay: index * STAGGER + 0.1 }}
        onAnimationComplete={last ? onLast : undefined}
      >
        {char}
      </motion.span>
    </span>
  );
}

/**
 * Loader: SENOVRA's letters appear one by one and fill with colour, then the
 * globe logo appears above them and the screen lifts away.
 *  - Leaves as soon as the sequence is done; there is no artificial waiting.
 *  - Reduced motion: everything shows at once, then a short fade.
 *  - A hard timeout guarantees it can never get stuck.
 */
export function Loader() {
  const reduceMotion = useReducedMotion() ?? false;
  const { value: storedSeen, set: markSeen } = useSessionFlag(LOADER_SESSION_KEY);
  const seen = SKIP_ENABLED && storedSeen;

  const [phase, setPhase] = useState<Phase>("intro");
  const [go, setGo] = useState(false);
  const [lettersDone, setLettersDone] = useState(false);
  const [introDone, setIntroDone] = useState(false);
  const [globeFailed, setGlobeFailed] = useState(false);

  const globeAvailable = hasAsset(assets.logoGlobe.src) && !globeFailed;

  useLockBodyScroll(!seen && phase !== "done");

  // Wait for the fonts (never longer than 2.5s), then start the letters.
  useEffect(() => {
    if (seen) {
      markSiteReady();
      return;
    }

    let alive = true;
    const timeout = new Promise<void>((resolve) => window.setTimeout(resolve, 2500));
    const fonts: Promise<unknown> = document.fonts?.ready ?? Promise.resolve();

    Promise.race([fonts, timeout]).then(() => {
      if (alive) setGo(true);
    });

    const hardStop = window.setTimeout(() => {
      setPhase((current) => (current === "intro" ? "exit" : current));
    }, 4500);

    return () => {
      alive = false;
      window.clearTimeout(hardStop);
    };
  }, [seen]);

  // Reduced motion: no sequence, just a brief pause.
  useEffect(() => {
    if (seen || !reduceMotion || !go) return;
    const timer = window.setTimeout(() => {
      setLettersDone(true);
      setIntroDone(true);
    }, 300);
    return () => window.clearTimeout(timer);
  }, [seen, reduceMotion, go]);

  // No globe to show: the intro is finished once the letters are.
  useEffect(() => {
    if (lettersDone && !globeAvailable) setIntroDone(true);
  }, [lettersDone, globeAvailable]);

  // Short hold on the finished logo, then lift away.
  useEffect(() => {
    if (!introDone) return;
    const timer = window.setTimeout(
      () => setPhase((current) => (current === "intro" ? "exit" : current)),
      reduceMotion ? 0 : 320,
    );
    return () => window.clearTimeout(timer);
  }, [introDone, reduceMotion]);

  // Release the page's own animations as the loader starts to lift.
  useEffect(() => {
    if (phase === "exit") markSiteReady();
  }, [phase]);

  if (seen || phase === "done") return null;

  const finishWhenExited = () => {
    if (phase === "exit") {
      markSeen();
      setPhase("done");
    }
  };

  return (
    <motion.div
      data-loader-root=""
      role="status"
      aria-live="polite"
      aria-label={`Loading ${siteConfig.name}`}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-ink"
      initial={false}
      animate={
        reduceMotion ? { opacity: phase === "exit" ? 0 : 1 } : { y: phase === "exit" ? "-100%" : "0%" }
      }
      transition={{ duration: reduceMotion ? 0.4 : 0.9, ease: EASE_IN_OUT }}
      onAnimationComplete={finishWhenExited}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 55% at 50% 42%, rgb(139 92 246 / 0.32), transparent 70%), radial-gradient(45% 45% at 85% 90%, rgb(245 166 90 / 0.2), transparent 70%), radial-gradient(40% 40% at 10% 85%, rgb(244 114 182 / 0.16), transparent 70%)",
        }}
      />
      <div aria-hidden="true" className="guides absolute inset-0 opacity-[0.14]" />

      <div className="relative flex flex-col items-center px-[var(--page-gutter)]">
        {/* Globe: its space is reserved from the start so nothing shifts. */}
        <div className="mb-6 flex h-[clamp(5.5rem,17vw,9.5rem)] items-center justify-center">
          {globeAvailable && (
            // eslint-disable-next-line @next/next/no-img-element
            <motion.img
              src={imageUrl(assets.logoGlobe.src, { width: 520, format: "auto" })}
              alt=""
              decoding="async"
              className="h-full w-auto object-contain drop-shadow-[0_0_40px_rgba(167,139,250,0.5)]"
              initial={{ opacity: 0, scale: 0.78, y: 14 }}
              animate={lettersDone ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.78, y: 14 }}
              transition={{ duration: reduceMotion ? 0 : 0.7, ease: EASE_OUT }}
              onAnimationComplete={() => {
                if (lettersDone) setIntroDone(true);
              }}
              onError={() => setGlobeFailed(true)}
            />
          )}
        </div>

        <div
          role="img"
          aria-label={siteConfig.name}
          className="flex font-brand text-[clamp(2.4rem,9.5vw,5.75rem)] uppercase leading-none tracking-[0.04em]"
        >
          {LETTERS.map((char, index) => (
            <LoaderLetter
              key={`${char}-${index}`}
              char={char}
              index={index}
              go={go}
              still={reduceMotion}
              last={index === LETTERS.length - 1}
              onLast={() => setLettersDone(true)}
            />
          ))}
        </div>

        <div className="relative mt-6 h-px w-full max-w-[min(34rem,80vw)] bg-line">
          <motion.span
            className="absolute inset-0 origin-left bg-[linear-gradient(90deg,#f5c27a,#f39bb3,#a78bfa)]"
            initial={{ scaleX: reduceMotion ? 1 : 0 }}
            animate={go ? { scaleX: 1 } : undefined}
            transition={{ duration: WORD_DURATION, ease: "linear" }}
          />
        </div>

        <motion.p
          className="meta mt-5 text-center"
          initial={{ opacity: 0, y: 8 }}
          animate={lettersDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
          transition={{ duration: reduceMotion ? 0 : 0.5, ease: EASE_OUT }}
        >
          {siteConfig.tagline}
        </motion.p>
      </div>
    </motion.div>
  );
}
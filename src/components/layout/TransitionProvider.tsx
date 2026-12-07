"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import { usePathname, useRouter } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { Logo } from "@/components/ui/Logo";
import { primaryNav } from "@/config/navigation";
import { EASE_IN_OUT, EASE_OUT } from "@/lib/motion";

type Phase = "idle" | "cover" | "reveal";

interface TransitionContextValue {
  navigate: (href: string, label?: string) => void;
}

const TransitionContext = createContext<TransitionContextValue>({
  navigate: (href) => {
    if (typeof window !== "undefined") window.location.assign(href);
  },
});

export function usePageTransition(): TransitionContextValue {
  return useContext(TransitionContext);
}

/**
 * Two curtains with curved edges. A warm gradient curtain sweeps up first,
 * then the dark curtain carrying the page name follows. The route changes
 * underneath, and the curtains lift away in the same order.
 */
const backVariants: Variants = {
  idle: { y: "112%", transition: { duration: 0 } },
  cover: { y: "0%", transition: { duration: 0.65, ease: EASE_IN_OUT } },
  reveal: { y: "-112%", transition: { duration: 0.7, ease: EASE_IN_OUT, delay: 0.12 } },
};

const frontVariants: Variants = {
  idle: { y: "112%", transition: { duration: 0 } },
  cover: { y: "0%", transition: { duration: 0.65, ease: EASE_IN_OUT, delay: 0.1 } },
  reveal: { y: "-112%", transition: { duration: 0.7, ease: EASE_IN_OUT } },
};

const curtain =
  "fixed inset-x-0 -top-[14vh] -bottom-[14vh] rounded-[50%/14vh]";

export function TransitionProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();

  const [phase, setPhase] = useState<Phase>("idle");
  const [label, setLabel] = useState("");

  const target = useRef("");
  const fromPath = useRef("");
  const pushed = useRef(false);
  const failsafe = useRef<number | undefined>(undefined);

  const busy = phase !== "idle";

  const navigate = useCallback(
    (href: string, nextLabel?: string) => {
      if (busy) return;
      if (reduceMotion) {
        router.push(href);
        return;
      }
      target.current = href;
      fromPath.current = pathname;
      pushed.current = false;
      setLabel(nextLabel ?? "");
      setPhase("cover");
    },
    [busy, reduceMotion, router, pathname],
  );

  const handleFrontComplete = (definition: unknown) => {
    if (definition === "cover") {
      pushed.current = true;
      router.push(target.current);
      window.clearTimeout(failsafe.current);
      // If the route never changes, don't leave the page covered.
      failsafe.current = window.setTimeout(() => setPhase("reveal"), 3000);
    }
  };

  const handleBackComplete = (definition: unknown) => {
    if (definition === "reveal") setPhase("idle");
  };

  useEffect(() => {
    if (phase === "cover" && pushed.current && pathname !== fromPath.current) {
      window.clearTimeout(failsafe.current);
      setPhase("reveal");
    }
  }, [pathname, phase]);

  useEffect(() => () => window.clearTimeout(failsafe.current), []);

  const value = useMemo(() => ({ navigate }), [navigate]);

  const name = (label || "Senovra").toUpperCase();
  const index = primaryNav.find((item) => item.label === label)?.index;
  const long = name.length > 14;

  return (
    <TransitionContext.Provider value={value}>
      {children}

      {/* Warm curtain (arrives first, leaves last). */}
      <motion.div
        aria-hidden="true"
        variants={backVariants}
        initial="idle"
        animate={phase}
        onAnimationComplete={handleBackComplete}
        className={`${curtain} z-[94] ${busy ? "pointer-events-auto" : "pointer-events-none"}`}
        style={{
          background: "linear-gradient(160deg, #5b21b6 0%, #be3f78 52%, #f59e0b 135%)",
        }}
      />

      {/* Dark curtain with the page name. */}
      <motion.div
        aria-hidden="true"
        variants={frontVariants}
        initial="idle"
        animate={phase}
        onAnimationComplete={handleFrontComplete}
        className={`${curtain} z-[95] overflow-hidden bg-ink ${busy ? "pointer-events-auto" : "pointer-events-none"}`}
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(60% 50% at 50% 50%, rgb(139 92 246 / 0.28), transparent 70%), radial-gradient(40% 40% at 90% 90%, rgb(245 166 90 / 0.16), transparent 70%)",
          }}
        />
        <div className="guides absolute inset-0 opacity-[0.12]" />

        <div className="relative flex h-full flex-col items-center justify-center px-6 text-center">
          <motion.div
            initial={false}
            animate={{ opacity: phase === "idle" ? 0 : 1, y: phase === "idle" ? 10 : 0 }}
            transition={{ duration: phase === "idle" ? 0 : 0.5, ease: EASE_OUT, delay: phase === "cover" ? 0.35 : 0 }}
          >
            <Logo variant="globe" size={44} />
          </motion.div>

          <p className="meta mt-6 text-accent">{index ?? "Senovra"}</p>

          <div
            className={`mt-4 flex flex-wrap justify-center font-brand uppercase leading-none tracking-[0.05em] ${
              long ? "text-[clamp(1.5rem,5vw,3.2rem)]" : "text-[clamp(2rem,7vw,5rem)]"
            }`}
          >
            {Array.from(name).map((char, i) => (
              <span key={`${char}-${i}`} className="inline-block overflow-hidden pb-[0.12em]">
                <motion.span
                  className="inline-block"
                  initial={false}
                  animate={{ y: phase === "idle" ? "115%" : "0%" }}
                  transition={{
                    duration: phase === "idle" ? 0 : 0.6,
                    ease: EASE_OUT,
                    delay: phase === "cover" ? 0.4 + i * 0.035 : 0,
                  }}
                >
                  {char === " " ? "\u00A0" : char}
                </motion.span>
              </span>
            ))}
          </div>

          <motion.span
            className="mt-7 block h-px w-44 origin-left bg-[linear-gradient(90deg,#f5c27a,#f39bb3,#a78bfa)]"
            initial={false}
            animate={{ scaleX: phase === "idle" ? 0 : 1 }}
            transition={{ duration: phase === "idle" ? 0 : 0.9, ease: EASE_OUT, delay: phase === "cover" ? 0.5 : 0 }}
          />
        </div>
      </motion.div>
    </TransitionContext.Provider>
  );
}
"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { Container } from "@/components/ui/Container";
import { CopyEmail } from "@/components/ui/CopyEmail";
import { Glass } from "@/components/ui/Glass";
import { Logo } from "@/components/ui/Logo";
import { MetaLabel } from "@/components/ui/MetaLabel";
import { Reveal } from "@/components/ui/Reveal";
import { SocialIcons } from "@/components/ui/SocialIcons";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { MAINTENANCE_MODE, maintenanceContent } from "@/config/maintenance";
import { siteConfig } from "@/config/site";
import { EASE_OUT } from "@/lib/motion";

interface MaintenanceScreenProps {
  /** Used by the /maintenance/ page so you can preview the screen. */
  preview?: boolean;
}

/** Milliseconds left until the optional expectedBackAt time, or null if none is set. */
function useCountdown(target: string): number | null {
  const [left, setLeft] = useState<number | null>(null);

  useEffect(() => {
    const time = target ? Date.parse(target) : Number.NaN;
    if (Number.isNaN(time)) {
      setLeft(null);
      return;
    }
    const tick = () => setLeft(Math.max(0, time - Date.now()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [target]);

  return left;
}

/** A wrench turning two gears. Drawn in SVG with built-in animation. */
function ToolScene({ still }: { still: boolean }) {
  return (
    <svg viewBox="0 0 320 280" role="img" aria-label="A wrench turning gears" className="h-auto w-full">
      <defs>
        <linearGradient id="mn-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f5c27a" />
          <stop offset="1" stopColor="#f39bb3" />
        </linearGradient>
        <linearGradient id="mn-violet" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#a78bfa" />
          <stop offset="1" stopColor="#f39bb3" />
        </linearGradient>
        <linearGradient id="mn-teal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#5fd4c0" />
          <stop offset="1" stopColor="#7dbefa" />
        </linearGradient>
      </defs>

      {/* Large gear */}
      <g transform="translate(98 168)">
        <g>
          {!still && (
            <animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="22s" repeatCount="indefinite" />
          )}
          <circle r="46" fill="none" stroke="url(#mn-violet)" strokeWidth="11" strokeDasharray="7.22 7.22" opacity="0.9" />
          <circle r="40" fill="none" stroke="url(#mn-violet)" strokeWidth="2.5" />
          <circle r="14" fill="none" stroke="url(#mn-violet)" strokeWidth="2.5" />
          <path d="M0 -26V-14M0 14V26M-26 0H-14M14 0H26" stroke="url(#mn-violet)" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      </g>

      {/* Small gear, turning the other way */}
      <g transform="translate(170 214)">
        <g>
          {!still && (
            <animateTransform attributeName="transform" type="rotate" from="360" to="0" dur="16s" repeatCount="indefinite" />
          )}
          <circle r="30" fill="none" stroke="url(#mn-teal)" strokeWidth="9" strokeDasharray="6.73 6.73" opacity="0.9" />
          <circle r="25" fill="none" stroke="url(#mn-teal)" strokeWidth="2.5" />
          <circle r="9" fill="none" stroke="url(#mn-teal)" strokeWidth="2.5" />
        </g>
      </g>

      {/* Nut and wrench */}
      <g transform="translate(240 84)">
        <polygon
          points="16,0 8,13.86 -8,13.86 -16,0 -8,-13.86 8,-13.86"
          fill="none"
          stroke="rgba(243,240,247,0.4)"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <g>
          {!still && (
            <animateTransform
              attributeName="transform"
              type="rotate"
              values="-20;16;-20"
              keyTimes="0;0.5;1"
              calcMode="spline"
              keySplines="0.45 0 0.55 1;0.45 0 0.55 1"
              dur="3.2s"
              repeatCount="indefinite"
            />
          )}
          <g transform="translate(-102 -42) scale(6)">
            <path
              d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"
              fill="none"
              stroke="url(#mn-gold)"
              strokeWidth="1.1"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          </g>
        </g>
      </g>

      {/* Sparks */}
      {!still &&
        [
          { x: 262, y: 52, begin: "0s" },
          { x: 286, y: 78, begin: "0.8s" },
          { x: 214, y: 40, begin: "1.6s" },
        ].map((spark) => (
          <circle key={spark.begin} cx={spark.x} cy={spark.y} r="2.5" fill="#f5c27a">
            <animate attributeName="opacity" values="0;1;0" dur="2.4s" begin={spark.begin} repeatCount="indefinite" />
          </circle>
        ))}
    </svg>
  );
}

function Countdown({ left }: { left: number }) {
  if (left <= 0) {
    return <p className="meta text-accent">Back any moment now</p>;
  }
  const totalSeconds = Math.floor(left / 1000);
  const units = [
    { label: "Days", value: Math.floor(totalSeconds / 86400) },
    { label: "Hours", value: Math.floor((totalSeconds % 86400) / 3600) },
    { label: "Minutes", value: Math.floor((totalSeconds % 3600) / 60) },
    { label: "Seconds", value: totalSeconds % 60 },
  ];

  return (
    <ul className="flex gap-3" aria-label="Time until we are back">
      {units.map((unit) => (
        <li key={unit.label} className="glass min-w-[4.5rem] rounded-2xl px-4 py-3 text-center">
          <span className="display-md block tabular-nums">{String(unit.value).padStart(2, "0")}</span>
          <span className="meta mt-1 block">{unit.label}</span>
        </li>
      ))}
    </ul>
  );
}

/** Full-screen "back soon" page. Shown on every route while MAINTENANCE_MODE is true. */
export function MaintenanceScreen({ preview = false }: MaintenanceScreenProps) {
  const content = maintenanceContent;
  const reduce = useReducedMotion() ?? false;
  const left = useCountdown(content.expectedBackAt);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (reduce || content.tasks.length === 0) return;
    const id = window.setInterval(() => setStep((value) => (value + 1) % content.tasks.length), 2400);
    return () => window.clearInterval(id);
  }, [reduce, content.tasks.length]);

  return (
    <main id="main" className="tone-gold relative flex min-h-svh flex-col overflow-hidden">
      <div aria-hidden="true" className="guides pointer-events-none absolute inset-0 opacity-[0.12]" />

      {preview && !MAINTENANCE_MODE && (
        <div className="relative z-10 border-b border-line bg-ink-3/60 px-6 py-3 text-center backdrop-blur">
          <MetaLabel>Preview: visitors only see this page while maintenance mode is on</MetaLabel>
        </div>
      )}

      <Container className="relative flex flex-1 flex-col gap-14 py-8 sm:py-12">
        <div className="flex items-center justify-between gap-6">
          <Logo size={34} />
          <MetaLabel dot>{content.eyebrow}</MetaLabel>
        </div>

        <div className="grid flex-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SplitHeading as="h1" immediate className="display-xl max-w-3xl" text={content.title} />
            <Reveal immediate delay={0.35} className="lead mt-7 max-w-xl">
              <p>{content.message}</p>
            </Reveal>

            {(left !== null || content.expectedBack) && (
              <Reveal immediate delay={0.45} className="mt-8 space-y-4">
                {content.expectedBack && <MetaLabel>{content.expectedBack}</MetaLabel>}
                {left !== null && <Countdown left={left} />}
              </Reveal>
            )}

            <Reveal immediate delay={0.55} className="mt-10 max-w-md">
              <div
                role="progressbar"
                aria-label="Maintenance in progress"
                className="relative h-1.5 overflow-hidden rounded-full bg-white/10"
              >
                <span className="shimmer absolute inset-y-0 left-0 w-1/3 rounded-full bg-[linear-gradient(90deg,transparent,#f5c27a,#f39bb3,transparent)]" />
              </div>

              <ul className="mt-6 space-y-3" aria-label="What we are doing">
                {content.tasks.map((task, index) => {
                  const done = index < step;
                  const active = index === step;
                  return (
                    <li
                      key={task}
                      className={`flex items-center gap-3 text-sm transition-colors duration-500 ${
                        active ? "text-paper" : done ? "text-paper/60" : "text-paper/35"
                      }`}
                    >
                      <span className="relative flex size-5 shrink-0 items-center justify-center">
                        {done ? (
                          <svg viewBox="0 0 16 16" className="size-4 text-status-live" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                            <path d="M3 8.5l3.2 3L13 4.5" />
                          </svg>
                        ) : active ? (
                          <motion.span
                            className="block size-4 rounded-full border-2 border-accent border-t-transparent"
                            animate={reduce ? undefined : { rotate: 360 }}
                            transition={{ duration: 0.9, repeat: Infinity, ease: "linear" }}
                          />
                        ) : (
                          <span className="block size-1.5 rounded-full bg-current" />
                        )}
                      </span>
                      {task}
                    </li>
                  );
                })}
              </ul>
            </Reveal>
          </div>

          <motion.div
            className="lg:col-span-5"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE_OUT, delay: 0.3 }}
          >
            <Glass variant="strong" outline className="rounded-[2rem] p-6 sm:p-10">
              <ToolScene still={reduce} />
            </Glass>
          </motion.div>
        </div>

        <Reveal immediate delay={0.7}>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-12">
            <CopyEmail
              className="lg:col-span-4"
              email={siteConfig.email}
              label="General enquiries"
              note="New projects, proposals and maintenance plans."
            />
            <CopyEmail
              className="lg:col-span-4"
              email={siteConfig.supportEmail}
              label="Support for existing websites"
              note="Issues with a website we built."
            />
            <Glass className="flex flex-col justify-between gap-5 rounded-2xl p-5 md:col-span-2 lg:col-span-4">
              <div>
                <p className="meta">Phone</p>
                <a href={`tel:${siteConfig.phoneHref}`} className="link-underline mt-2 inline-block text-lg font-medium">
                  {siteConfig.phone}
                </a>
              </div>
              <SocialIcons />
            </Glass>
          </div>
        </Reveal>
      </Container>
    </main>
  );
}
"use client";

import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { ArrowIcon, Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Glass } from "@/components/ui/Glass";
import { MetaLabel } from "@/components/ui/MetaLabel";
import { Reveal } from "@/components/ui/Reveal";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { heroContent } from "@/content/home";
import { projectHref, projects } from "@/content/projects";
import { services } from "@/content/services";
import { useFinePointer } from "@/hooks/useFinePointer";
import { EASE_OUT } from "@/lib/motion";
import type { ServiceSlug } from "@/types";

const TAB_LABEL: Record<ServiceSlug, string> = {
  "website-development": "Websites",
  "web-applications": "Web apps",
  "ui-ux-design": "UI/UX",
  "e-commerce": "E-commerce",
  "custom-software": "Software",
  "website-maintenance": "Maintenance",
};

const INTERVAL = 5200;

const PRINCIPLES = [
  { label: "Fast by default", text: "Lean builds and carefully optimised media, so pages load quickly." },
  { label: "Accessible", text: "Semantic structure, keyboard access and readable contrast are part of every build." },
  { label: "Built to be maintained", text: "Clean architecture and reusable components, so a site can keep evolving." },
];

/** Three principles as tags below the panel. Hover one to read a line about it. */
function HeroPrinciples() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <div className="mt-6">
      <ul className="flex flex-wrap gap-2">
        {PRINCIPLES.map((principle, index) => (
          <li key={principle.label}>
            <button
              type="button"
              aria-describedby="hero-principle-hint"
              onMouseEnter={() => setActive(index)}
              onMouseLeave={() => setActive(null)}
              onFocus={() => setActive(index)}
              onBlur={() => setActive(null)}
              className={`glass rounded-full px-4 py-2 font-mono text-[0.66rem] uppercase tracking-[0.14em] transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/60 hover:text-accent ${
                active === index ? "border-accent/60 text-accent" : "text-paper"
              }`}
            >
              {principle.label}
            </button>
          </li>
        ))}
      </ul>
      <p id="hero-principle-hint" aria-live="polite" className="mt-3 min-h-[2.75rem] max-w-md text-sm text-paper/60">
        {active !== null ? PRINCIPLES[active].text : "Hover a tag to see how we build."}
      </p>
    </div>
  );
}

/** Interactive panel that answers "what does Senovra do?". Rotates by itself; click or hover to take over. */
function CapabilityConsole() {
  const reduce = useReducedMotion() ?? false;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    if (paused || reduce) return;
    const timer = window.setTimeout(() => setActive((index) => (index + 1) % services.length), INTERVAL);
    return () => window.clearTimeout(timer);
  }, [active, paused, reduce]);

  const move = (to: number) => {
    const next = (to + services.length) % services.length;
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      event.preventDefault();
      move(index + 1);
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      event.preventDefault();
      move(index - 1);
    }
  };

  const service = services[active];

  return (
    <Glass
      variant="strong"
      outline
      className="rounded-[1.75rem] p-2.5 sm:p-3"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="grid gap-2 md:grid-cols-[10.5rem_1fr]">
        <div
          role="tablist"
          aria-label={heroContent.consoleLabel}
          aria-orientation="vertical"
          className="flex gap-1 overflow-x-auto p-1 md:flex-col md:overflow-visible"
        >
          {services.map((item, index) => {
            const selected = index === active;
            return (
              <button
                key={item.slug}
                ref={(node) => {
                  tabRefs.current[index] = node;
                }}
                type="button"
                role="tab"
                id={`cap-tab-${item.slug}`}
                aria-selected={selected}
                aria-controls="cap-panel"
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(index)}
                onMouseEnter={() => setActive(index)}
                onKeyDown={(event) => onKeyDown(event, index)}
                className={`relative isolate flex shrink-0 items-center gap-3 rounded-xl px-4 py-3 text-left text-sm transition-colors duration-300 ${
                  selected ? "text-paper" : "text-mute hover:text-paper"
                }`}
              >
                {selected && (
                  <motion.span
                    layoutId="cap-tab-bg"
                    className="absolute inset-0 -z-10 rounded-xl bg-white/10"
                    transition={{ type: "spring", stiffness: 380, damping: 34 }}
                  />
                )}
                <span className="meta">{item.index}</span>
                <span className="whitespace-nowrap">{TAB_LABEL[item.slug]}</span>
                {selected && (
                  <motion.span
                    key={`${active}-${paused}`}
                    aria-hidden="true"
                    className="absolute inset-x-3 bottom-1 h-px origin-left bg-accent"
                    initial={{ scaleX: paused || reduce ? 1 : 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: paused || reduce ? 0 : INTERVAL / 1000, ease: "linear" }}
                  />
                )}
              </button>
            );
          })}
        </div>

        <div
          id="cap-panel"
          role="tabpanel"
          aria-labelledby={`cap-tab-${service.slug}`}
          className="relative min-h-[19rem] overflow-hidden rounded-2xl bg-ink/45 p-6 sm:p-8"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={service.slug}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4, ease: EASE_OUT }}
            >
              <p className="meta">{service.index} / Service</p>
              <p className="display-md mt-3">{service.name}</p>
              <p className="mt-4 max-w-md text-paper/70">{service.answer}</p>

              <ul className="mt-6 flex flex-wrap gap-2" aria-label="What it covers">
                {service.capabilities.map((capability) => (
                  <li
                    key={capability}
                    className="rounded-full border border-line-strong bg-white/5 px-3 py-1.5 text-xs text-paper/80"
                  >
                    {capability}
                  </li>
                ))}
              </ul>

              <TransitionLink
                href={service.href}
                label={service.name}
                className="link-underline mt-8 inline-flex items-center gap-2 font-mono text-[0.72rem] uppercase tracking-[0.14em] text-accent"
              >
                Explore service
                <ArrowIcon />
              </TransitionLink>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </Glass>
  );
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion() ?? false;
  const fine = useFinePointer();

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const copyY = useTransform(scrollYProgress, [0, 1], ["0%", "-10%"]);
  const consoleY = useTransform(scrollYProgress, [0, 1], ["0%", "8%"]);

  // Gentle pointer parallax for the glow orbs behind the panel.
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 60, damping: 20 });
  const sy = useSpring(py, { stiffness: 60, damping: 20 });
  const orbAX = useTransform(sx, [-0.5, 0.5], [-34, 34]);
  const orbAY = useTransform(sy, [-0.5, 0.5], [-24, 24]);
  const orbBX = useTransform(sx, [-0.5, 0.5], [28, -28]);
  const orbBY = useTransform(sy, [-0.5, 0.5], [20, -20]);

  useEffect(() => {
    if (!fine || reduce) return;
    const onMove = (event: PointerEvent) => {
      px.set(event.clientX / window.innerWidth - 0.5);
      py.set(event.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [fine, reduce, px, py]);

  const building = projects.filter((project) => project.status === "in-development");

  return (
    <section
      ref={ref}
      aria-label="What Senovra does"
      className="tone-gold relative isolate flex min-h-svh items-center overflow-hidden pb-20 pt-[calc(var(--header-h)+3rem)]"
    >
      <div aria-hidden="true" className="guides pointer-events-none absolute inset-0 opacity-[0.1]" />

      <Container className="relative grid items-center gap-14 lg:grid-cols-12">
        <motion.div style={reduce ? undefined : { y: copyY }} className="lg:col-span-6">
          <Reveal variant="fade" immediate>
            <Glass spotlight={false} className="inline-flex items-center gap-2.5 rounded-full px-4 py-2">
              <span aria-hidden="true" className="size-1.5 animate-pulse rounded-full bg-accent" />
              <MetaLabel className="text-paper/80">{heroContent.eyebrow}</MetaLabel>
            </Glass>
          </Reveal>

          <SplitHeading as="h1" immediate delay={0.1} className="display-xl mt-7 max-w-2xl" text={heroContent.headline} />

          <Reveal immediate delay={0.55} className="lead mt-7 max-w-lg">
            <p>{heroContent.statement}</p>
          </Reveal>

          <Reveal immediate delay={0.7} className="mt-9 flex flex-wrap gap-3">
            <Button href="/contact/" label="Contact">
              Start a project
            </Button>
            <Button href="/portfolio/" label="Work" variant="ghost">
              View our work
            </Button>
          </Reveal>

          <Reveal immediate delay={0.85} className="mt-10">
            <Glass spotlight={false} className="inline-flex flex-wrap items-center gap-x-5 gap-y-2 rounded-full px-5 py-3">
              <span className="meta flex items-center gap-2.5">
                <span aria-hidden="true" className="size-1.5 animate-pulse rounded-full bg-status-build" />
                {heroContent.nowBuilding}
              </span>
              {building.map((project) => (
                <TransitionLink
                  key={project.slug}
                  href={projectHref(project)}
                  label={project.name}
                  className="link-underline text-sm"
                >
                  {project.name}
                </TransitionLink>
              ))}
            </Glass>
          </Reveal>
        </motion.div>

        <motion.div style={reduce ? undefined : { y: consoleY }} className="relative lg:col-span-6">
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-20 size-80 rounded-full"
            style={{
              x: reduce ? 0 : orbAX,
              y: reduce ? 0 : orbAY,
              background: "radial-gradient(closest-side, rgb(167 139 250 / 0.45), transparent)",
            }}
          />
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-20 -left-16 size-72 rounded-full"
            style={{
              x: reduce ? 0 : orbBX,
              y: reduce ? 0 : orbBY,
              background: "radial-gradient(closest-side, rgb(245 194 122 / 0.35), transparent)",
            }}
          />
          <svg
            aria-hidden="true"
            viewBox="0 0 400 400"
            className="spin-slow pointer-events-none absolute left-1/2 top-1/2 hidden w-[125%] max-w-none -translate-x-1/2 -translate-y-1/2 opacity-30 xl:block"
            fill="none"
            stroke="url(#ring)"
            strokeWidth="0.6"
          >
            <defs>
              <linearGradient id="ring" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#f5c27a" />
                <stop offset="1" stopColor="#a78bfa" />
              </linearGradient>
            </defs>
            <circle cx="200" cy="200" r="196" strokeDasharray="2 7" />
            <circle cx="200" cy="200" r="160" />
          </svg>

          <Reveal immediate delay={0.4} className="relative">
            <CapabilityConsole />
            <HeroPrinciples />
          </Reveal>
        </motion.div>
      </Container>

      <Reveal variant="fade" immediate delay={1.2} className="absolute bottom-6 left-0 right-0">
        <Container className="flex items-center gap-4">
          <span className="meta">{heroContent.scrollLabel}</span>
          <span aria-hidden="true" className="relative h-px w-16 overflow-hidden bg-line-strong">
            <motion.span
              className="absolute inset-y-0 left-0 w-1/2 bg-accent"
              animate={reduce ? undefined : { x: ["-100%", "200%"] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
            />
          </span>
        </Container>
      </Reveal>
    </section>
  );
}
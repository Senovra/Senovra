"use client";

import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { Container } from "@/components/ui/Container";
import { Glass } from "@/components/ui/Glass";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { processContent } from "@/content/home";
import { processSteps } from "@/content/process";
import type { ProcessStep } from "@/types";

interface StepProps {
  step: ProcessStep;
  index: number;
  total: number;
  progress: MotionValue<number>;
  still: boolean;
}

function Step({ step, index, total, progress, still }: StepProps) {
  const start = index / total;
  const lit = useTransform(progress, [Math.max(0, start - 0.08), start + 0.02], [0, 1]);
  const opacity = useTransform(lit, [0, 1], [0.4, 1]);
  const scale = useTransform(lit, [0, 1], [0.88, 1]);
  const glow = useTransform(lit, [0, 1], ["0 0 0 0 rgba(45,208,242,0)", "0 0 28px 0 rgba(45,208,242,0.55)"]);

  return (
    <li className="relative pb-6 pl-16 last:pb-0 sm:pl-20">
      <motion.span
        aria-hidden="true"
        className="glass absolute left-0 top-5 flex size-10 items-center justify-center rounded-full font-mono text-[0.7rem] text-paper"
        style={still ? undefined : { opacity, scale, boxShadow: glow }}
      >
        {step.index}
      </motion.span>
      <Glass className="rounded-2xl p-6 sm:p-7">
        <p className="meta">Step {step.index}</p>
        <h3 className="display-sm mt-3">{step.title}</h3>
        <p className="mt-3 max-w-md text-paper/70">{step.summary}</p>
      </Glass>
    </li>
  );
}

/** A timeline that fills with light as you scroll through it. */
export function Process() {
  const listRef = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion() ?? false;
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 75%", "end 60%"] });

  return (
    <section aria-label="Our process" className="relative py-24 sm:py-32">
      <Container className="grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <SectionHeader
              index={processContent.index}
              label={processContent.label}
              title={processContent.title}
              intro={processContent.intro}
            />
          </div>
        </div>

        <div className="relative lg:col-span-7">
          <span aria-hidden="true" className="absolute bottom-10 left-5 top-10 w-px bg-line" />
          <motion.span
            aria-hidden="true"
            className="absolute bottom-10 left-5 top-10 w-px origin-top bg-[linear-gradient(180deg,var(--color-accent),var(--color-iris))]"
            style={{ scaleY: reduce ? 1 : scrollYProgress }}
          />
          <ol ref={listRef} className="relative space-y-0">
            {processSteps.map((step, index) => (
              <Step
                key={step.index}
                step={step}
                index={index}
                total={processSteps.length}
                progress={scrollYProgress}
                still={reduce}
              />
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
"use client";

import { motion } from "motion/react";
import { useEffect, useState } from "react";

const SECTIONS = [
  { id: "development", label: "Development" },
  { id: "plans", label: "Maintenance" },
  { id: "compare", label: "Compare" },
  { id: "add-ons", label: "Add-ons" },
  { id: "billing", label: "Billing" },
  { id: "custom", label: "Custom quote" },
  { id: "faq", label: "FAQ" },
];

/** Sticky glass navigation that highlights the section you are reading. */
export function PricingNav() {
  const [active, setActive] = useState("development");

  useEffect(() => {
    const elements = SECTIONS.map((section) => document.getElementById(section.id)).filter(
      (element): element is HTMLElement => element !== null,
    );

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0, 0.25, 0.5, 1] },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="Pricing sections"
      className="sticky top-[calc(var(--header-h)+0.5rem)] z-[65] mx-auto my-8 w-fit max-w-[calc(100%-2rem)]"
    >
      <ul className="glass flex gap-1 overflow-x-auto rounded-full p-1.5">
        {SECTIONS.map((section) => (
          <li key={section.id}>
            <a
              href={`#${section.id}`}
              aria-current={active === section.id ? "true" : undefined}
              className="meta relative isolate block whitespace-nowrap rounded-full px-4 py-2 transition-colors hover:text-paper aria-[current=true]:text-paper"
            >
              {active === section.id && (
                <motion.span
                  layoutId="pricing-nav-pill"
                  className="absolute inset-0 -z-10 rounded-full bg-white/12"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
              {section.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
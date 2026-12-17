"use client";

import { motion } from "motion/react";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { useSiteReady } from "@/hooks/useSiteReady";
import { EASE_OUT } from "@/lib/motion";
import { cn } from "@/lib/utils";

function DockIcon({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-[1.3rem]"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

const items: Array<{ label: string; href: string; icon: ReactNode }> = [
  {
    label: "About",
    href: "/about/",
    icon: (
      <DockIcon>
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="16" x2="12" y2="12" />
        <line x1="12" y1="8" x2="12.01" y2="8" />
      </DockIcon>
    ),
  },
  {
    label: "Work",
    href: "/portfolio/",
    icon: (
      <DockIcon>
        <rect x="3" y="3" width="7" height="7" />
        <rect x="14" y="3" width="7" height="7" />
        <rect x="14" y="14" width="7" height="7" />
        <rect x="3" y="14" width="7" height="7" />
      </DockIcon>
    ),
  },
  {
    label: "Services",
    href: "/services/",
    icon: (
      <DockIcon>
        <polygon points="12 2 2 7 12 12 22 7 12 2" />
        <polyline points="2 17 12 22 22 17" />
        <polyline points="2 12 12 17 22 12" />
      </DockIcon>
    ),
  },
  {
    label: "Pricing",
    href: "/pricing/",
    icon: (
      <DockIcon>
        <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
        <line x1="7" y1="7" x2="7.01" y2="7" />
      </DockIcon>
    ),
  },
  {
    label: "Contact",
    href: "/contact/",
    icon: (
      <DockIcon>
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </DockIcon>
    ),
  },
];

/**
 * A floating frosted-glass navigation bar for phones and tablets (hidden on
 * laptops and larger, where the header has the links). It slides away while
 * someone is typing in a form, so it never covers the keyboard.
 */
export function MobileDock() {
  const pathname = usePathname();
  const ready = useSiteReady();
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    const isField = (target: EventTarget | null) =>
      target instanceof HTMLElement && target.matches("input, textarea, select, [role='combobox']");

    const onIn = (event: FocusEvent) => {
      if (isField(event.target)) setTyping(true);
    };
    const onOut = () => setTyping(false);

    document.addEventListener("focusin", onIn);
    document.addEventListener("focusout", onOut);
    return () => {
      document.removeEventListener("focusin", onIn);
      document.removeEventListener("focusout", onOut);
    };
  }, []);

  const clean = pathname.replace(/\/+$/, "") || "/";
  const isActive = (href: string): boolean => {
    const base = href.replace(/\/+$/, "");
    if (href === "/contact/" && clean === "/planner") return true;
    return clean === base || clean.startsWith(`${base}/`);
  };

  const visible = ready && !typing;

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-[56] flex justify-center px-3 lg:hidden">
      <motion.nav
        aria-label="Quick navigation"
        className="pointer-events-auto relative w-full max-w-md rounded-full border border-white/20 bg-[linear-gradient(150deg,rgba(255,255,255,0.16),rgba(255,255,255,0.04))] p-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.35),inset_0_-1px_0_rgba(255,255,255,0.06),0_24px_44px_-16px_rgba(0,0,0,0.65)] backdrop-blur-2xl backdrop-saturate-[1.8]"
        initial={{ y: "160%" }}
        animate={{ y: visible ? "0%" : "160%" }}
        transition={{ duration: 0.6, ease: EASE_OUT }}
      >
        {/* Bright top edge, like light catching the glass. */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/70 to-transparent"
        />
        <ul className="grid grid-cols-5">
          {items.map((item) => {
            const active = isActive(item.href);
            return (
              <li key={item.href}>
                <TransitionLink
                  href={item.href}
                  label={item.label}
                  aria-current={active ? "page" : undefined}
                  className="relative isolate flex flex-col items-center gap-1 rounded-full px-1 py-2.5"
                >
                  {active && (
                    <motion.span
                      layoutId="dock-pill"
                      className="absolute inset-0 -z-10 rounded-full border border-white/30 bg-[linear-gradient(160deg,rgba(255,255,255,0.28),rgba(255,255,255,0.08))] shadow-[inset_0_1px_0_rgba(255,255,255,0.5),0_8px_18px_-8px_rgba(242,184,114,0.55)]"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className={cn("transition-colors duration-300", active ? "text-accent" : "text-mute")}>
                    {item.icon}
                  </span>
                  <span
                    className={cn(
                      "font-mono text-[0.56rem] uppercase tracking-[0.12em] transition-colors duration-300",
                      active ? "text-paper" : "text-mute",
                    )}
                  >
                    {item.label}
                  </span>
                </TransitionLink>
              </li>
            );
          })}
        </ul>
      </motion.nav>
    </div>
  );
}
"use client";

import { AnimatePresence, motion } from "motion/react";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { Container } from "@/components/ui/Container";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { primaryNav } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { useLockBodyScroll } from "@/hooks/useLockBodyScroll";
import { EASE_IN_OUT, EASE_OUT } from "@/lib/motion";

interface MenuOverlayProps {
  open: boolean;
  onClose: () => void;
}

const normalize = (path: string) => (path.length > 1 ? path.replace(/\/+$/, "") : path);

/** Full-screen glass navigation with focus trapping and Escape to close. */
export function MenuOverlay({ open, onClose }: MenuOverlayProps) {
  const pathname = usePathname();
  const rootRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useLockBodyScroll(open);

  useEffect(() => {
    if (!open) return;

    const previous = document.activeElement as HTMLElement | null;

    const getFocusable = (): HTMLElement[] => {
      const toggle = document.querySelector<HTMLElement>("[data-menu-toggle]");
      const inside = Array.from(
        rootRef.current?.querySelectorAll<HTMLElement>("a[href], button:not([disabled])") ?? [],
      );
      return toggle ? [toggle, ...inside] : inside;
    };

    const focusTimer = window.setTimeout(() => {
      const items = getFocusable();
      (items[1] ?? items[0])?.focus();
    }, 80);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onCloseRef.current();
        return;
      }
      if (event.key !== "Tab") return;

      const items = getFocusable();
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;

      if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", onKeyDown);
      previous?.focus?.();
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="menu"
          id="site-menu"
          ref={rootRef}
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          className="fixed inset-0 z-[60] overflow-y-auto bg-ink/80 backdrop-blur-2xl backdrop-saturate-150"
          initial={{ clipPath: "inset(0 0 100% 0)" }}
          animate={{ clipPath: "inset(0 0 0% 0)" }}
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.8, ease: EASE_IN_OUT }}
        >
          <div aria-hidden="true" className="guides pointer-events-none absolute inset-0 opacity-[0.12]" />

          <Container className="relative grid min-h-full gap-12 pb-12 pt-[calc(var(--header-h)+2rem)] lg:grid-cols-12 lg:gap-10">
            <nav aria-label="Primary" className="lg:col-span-8">
              <ul className="group/list border-t border-line">
                {primaryNav.map((item, index) => {
                  const active = normalize(item.href) === normalize(pathname);
                  return (
                    <li
                      key={item.href}
                      className="overflow-hidden border-b border-line transition-opacity duration-500 group-hover/list:opacity-35 hover:opacity-100!"
                    >
                      <motion.div
                        initial={{ y: "105%" }}
                        animate={{ y: "0%" }}
                        transition={{ duration: 0.9, ease: EASE_OUT, delay: 0.3 + index * 0.07 }}
                      >
                        <TransitionLink
                          href={item.href}
                          label={item.label}
                          aria-current={active ? "page" : undefined}
                          onClick={() => onCloseRef.current()}
                          className="flex items-baseline gap-5 py-3 sm:gap-8 sm:py-4"
                        >
                          <span className="meta w-8 shrink-0">{item.index}</span>
                          <span className="display-lg">{item.label}</span>
                          {active && (
                            <span aria-hidden="true" className="size-2 shrink-0 self-center rounded-full bg-accent" />
                          )}
                        </TransitionLink>
                      </motion.div>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <motion.aside
              aria-label="Contact details"
              className="glass flex flex-col justify-end gap-7 self-end rounded-3xl p-6 lg:col-span-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: EASE_OUT, delay: 0.7 }}
            >
              <div className="space-y-1.5">
                <p className="meta">New projects & plans</p>
                <a href={`mailto:${siteConfig.email}`} className="link-underline inline-block text-lg">
                  {siteConfig.email}
                </a>
              </div>
              <div className="space-y-1.5">
                <p className="meta">Support</p>
                <a href={`mailto:${siteConfig.supportEmail}`} className="link-underline inline-block text-lg">
                  {siteConfig.supportEmail}
                </a>
              </div>
              <div className="space-y-1.5">
                <p className="meta">Phone</p>
                <a href={`tel:${siteConfig.phoneHref}`} className="link-underline inline-block text-lg">
                  {siteConfig.phone}
                </a>
                <p>
                  <a
                    href={siteConfig.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline inline-block text-lg"
                  >
                    LinkedIn
                  </a>
                </p>
              </div>
              <p className="text-gradient w-fit font-medium">{siteConfig.tagline}</p>
            </motion.aside>
          </Container>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
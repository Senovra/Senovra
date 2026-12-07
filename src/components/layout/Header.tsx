"use client";

import { motion } from "motion/react";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { MenuOverlay } from "@/components/layout/MenuOverlay";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { primaryNav } from "@/config/navigation";
import { useScrolled } from "@/hooks/useScrolled";
import { cn } from "@/lib/utils";

const normalize = (path: string) => (path.length > 1 ? path.replace(/\/+$/, "") : path);
const desktopNav = primaryNav.filter((item) => item.href !== "/");

/** Glass top bar: logo, desktop navigation with a sliding highlight, and the mobile menu. */
export function Header() {
  const pathname = usePathname();
  const { scrolled, direction } = useScrolled();
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const hidden = direction === "down" && scrolled && !open;

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-[70] border-b transition-[transform,background-color,border-color,backdrop-filter] duration-500 ease-[var(--ease-expo)]",
          hidden ? "-translate-y-full" : "translate-y-0",
          scrolled && !open
            ? "border-line bg-ink/55 backdrop-blur-xl backdrop-saturate-150"
            : "border-transparent",
        )}
        style={{ height: "var(--header-h)" }}
      >
        <Container className="flex h-full items-center justify-between gap-6">
          <TransitionLink href="/" label="Home" aria-label="Senovra, home" className="inline-flex">
            <Logo size={32} />
          </TransitionLink>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="glass flex items-center gap-1 rounded-full p-1" onMouseLeave={() => setHovered(null)}>
              {desktopNav.map((item) => {
                const active = normalize(item.href) === normalize(pathname);
                return (
                  <li key={item.href}>
                    <TransitionLink
                      href={item.href}
                      label={item.label}
                      aria-current={active ? "page" : undefined}
                      onMouseEnter={() => setHovered(item.href)}
                      onFocus={() => setHovered(item.href)}
                      onBlur={() => setHovered(null)}
                      className={cn(
                        "relative isolate block rounded-full px-4 py-2 font-mono text-[0.7rem] uppercase tracking-[0.14em] transition-colors duration-300",
                        active ? "text-paper" : "text-mute hover:text-paper",
                      )}
                    >
                      {hovered === item.href && (
                        <motion.span
                          layoutId="nav-pill"
                          className="absolute inset-0 -z-10 rounded-full bg-white/10"
                          transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        />
                      )}
                      {active && (
                        <span
                          aria-hidden="true"
                          className="absolute bottom-1 left-1/2 size-1 -translate-x-1/2 rounded-full bg-accent"
                        />
                      )}
                      {item.label}
                    </TransitionLink>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden md:block">
              <Button href="/contact/" label="Contact" className="px-5 py-2.5">
                Start a project
              </Button>
            </div>

            <button
              type="button"
              data-menu-toggle=""
              aria-expanded={open}
              aria-controls="site-menu"
              onClick={() => setOpen((value) => !value)}
              className="group glass inline-flex items-center gap-3 rounded-full px-4 py-2.5 font-mono text-[0.7rem] uppercase tracking-[0.14em] text-paper lg:hidden"
            >
              <span>{open ? "Close" : "Menu"}</span>
              <span aria-hidden="true" className="relative block h-2.5 w-5">
                <span
                  className={cn(
                    "absolute left-0 h-px w-full bg-current transition-all duration-500 ease-[var(--ease-expo)]",
                    open ? "top-1/2 rotate-45" : "top-0",
                  )}
                />
                <span
                  className={cn(
                    "absolute left-0 h-px w-full bg-current transition-all duration-500 ease-[var(--ease-expo)]",
                    open ? "top-1/2 -rotate-45" : "bottom-0",
                  )}
                />
              </span>
            </button>
          </div>
        </Container>
      </header>

      <MenuOverlay open={open} onClose={close} />
    </>
  );
}
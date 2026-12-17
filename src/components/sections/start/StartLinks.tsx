"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowIcon } from "@/components/ui/Button";
import { Glass } from "@/components/ui/Glass";
import { Logo } from "@/components/ui/Logo";
import { Reveal } from "@/components/ui/Reveal";
import { SocialIcons } from "@/components/ui/SocialIcons";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import { whatsappUrl } from "@/lib/whatsapp";

function Icon({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

interface StartLink {
  label: string;
  href: string;
  icon: ReactNode;
  external?: boolean;
  primary?: boolean;
}

const links: StartLink[] = [
  {
    label: "Plan your project",
    href: "/planner/",
    primary: true,
    icon: (
      <Icon>
        <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
        <rect x="8" y="2" width="8" height="4" rx="1" ry="1" />
      </Icon>
    ),
  },
  {
    label: "View pricing",
    href: "/pricing/",
    icon: (
      <Icon>
        <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
        <line x1="7" y1="7" x2="7.01" y2="7" />
      </Icon>
    ),
  },
  ...(siteConfig.whatsapp.enabled
    ? [
        {
          label: "Chat on WhatsApp",
          href: whatsappUrl("Hi Senovra, I found you on Instagram and I’d like to discuss a project."),
          external: true,
          icon: (
            <Icon>
              <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
            </Icon>
          ),
        } satisfies StartLink,
      ]
    : []),
  {
    label: "See our work",
    href: "/portfolio/",
    icon: (
      <Icon>
        <rect x="3" y="3" width="7" height="7" />
        <rect x="14" y="3" width="7" height="7" />
        <rect x="14" y="14" width="7" height="7" />
        <rect x="3" y="14" width="7" height="7" />
      </Icon>
    ),
  },
  {
    label: "Visit our website",
    href: "/",
    icon: (
      <Icon>
        <circle cx="12" cy="12" r="10" />
        <line x1="2" y1="12" x2="22" y2="12" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </Icon>
    ),
  },
];

/** The Instagram link-in-bio page: the logo, the tagline and a few big buttons. */
export function StartLinks() {
  return (
    <main
      id="main"
      className="tone-gold relative flex min-h-svh flex-col items-center overflow-hidden px-5 pb-10 pt-[max(3rem,env(safe-area-inset-top))]"
    >
      <div aria-hidden="true" className="guides pointer-events-none absolute inset-0 opacity-[0.1]" />

      <div className="relative flex w-full max-w-md flex-1 flex-col">
        <Reveal immediate className="flex flex-col items-center text-center">
          <Logo size={56} />
          <p className="text-gradient-brand mt-5 font-medium tracking-tight">{siteConfig.tagline}</p>
          <p className="meta mt-3">Choose where to go</p>
        </Reveal>

        <ul className="mt-9 space-y-3">
          {links.map((item, index) => {
            const row = (
              <span className="flex items-center gap-4 p-4">
                <span
                  className={cn(
                    "inline-flex size-11 shrink-0 items-center justify-center rounded-xl",
                    item.primary ? "bg-ink/10" : "glass text-accent",
                  )}
                >
                  {item.icon}
                </span>
                <span className="flex-1 text-left font-medium tracking-tight">{item.label}</span>
                <ArrowIcon className="shrink-0 opacity-70 transition-transform duration-500 ease-[var(--ease-expo)] group-hover:translate-x-1" />
              </span>
            );

            const anchor = item.external ? (
              <a href={item.href} target="_blank" rel="noopener noreferrer" className="group block">
                {row}
              </a>
            ) : (
              <Link href={item.href} className="group block">
                {row}
              </Link>
            );

            return (
              <li key={item.label}>
                <Reveal immediate delay={0.15 + index * 0.08}>
                  {item.primary ? (
                    <div className="overflow-hidden rounded-2xl bg-[linear-gradient(100deg,#f5c27a,#f39bb3_55%,#a78bfa)] text-ink shadow-[0_14px_34px_-14px_rgba(242,184,114,0.7)] transition-transform duration-500 ease-[var(--ease-expo)] hover:-translate-y-0.5">
                      {anchor}
                    </div>
                  ) : (
                    <Glass className="rounded-2xl">{anchor}</Glass>
                  )}
                </Reveal>
              </li>
            );
          })}
        </ul>

        <Reveal immediate delay={0.7} className="mt-auto flex flex-col items-center gap-4 pt-10">
          <SocialIcons />
          <Link href="/" className="meta link-underline">
            senovra.com
          </Link>
        </Reveal>
      </div>
    </main>
  );
}
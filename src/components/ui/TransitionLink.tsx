"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { AnchorHTMLAttributes, MouseEvent, ReactNode } from "react";
import { usePageTransition } from "@/components/layout/TransitionProvider";
import { isExternalHref } from "@/lib/utils";

interface TransitionLinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> {
  href: string;
  /** Word shown on the wipe panel while navigating, e.g. "Work". */
  label?: string;
  children: ReactNode;
}

const pathOf = (href: string) => href.split("#")[0].split("?")[0];
const normalize = (path: string) => (path.length > 1 ? path.replace(/\/+$/, "") : path);

/** Link that plays the page wipe between routes. External links open normally. */
export function TransitionLink({
  href,
  label,
  children,
  onClick,
  target,
  rel,
  ...rest
}: TransitionLinkProps) {
  const pathname = usePathname();
  const { navigate } = usePageTransition();

  if (isExternalHref(href)) {
    const isWeb = /^(https?:)?\/\//i.test(href);
    return (
      <a
        href={href}
        target={target ?? (isWeb ? "_blank" : undefined)}
        rel={rel ?? (isWeb ? "noopener noreferrer" : undefined)}
        onClick={onClick}
        {...rest}
      >
        {children}
      </a>
    );
  }

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (event.defaultPrevented) return;
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (target && target !== "_self") return;

    const destination = pathOf(href);
    // Same page or a pure #hash link: let the normal link behaviour handle it.
    if (!destination || normalize(destination) === normalize(pathname)) return;

    event.preventDefault();
    navigate(href, label);
  };

  return (
    <Link href={href} onClick={handleClick} target={target} rel={rel} {...rest}>
      {children}
    </Link>
  );
}
import { siteConfig } from "@/config/site";

/** Joins class names, ignoring empty values. */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

/** 1 -> "01" */
export function pad2(n: number): string {
  return String(n).padStart(2, "0");
}

/**
 * Builds a full public URL for a path. Adds the trailing slash the
 * site uses (e.g. /about -> https://www.senovra.com/about/).
 */
export function absoluteUrl(path = "/"): string {
  if (/^https?:\/\//i.test(path)) return path;
  const clean = path.startsWith("/") ? path : `/${path}`;
  const keepAsIs = /\.[a-z0-9]+$/i.test(clean) || clean.includes("?") || clean.endsWith("/");
  return `${siteConfig.url}${keepAsIs ? clean : `${clean}/`}`;
}

export function isExternalHref(href: string): boolean {
  return /^(https?:)?\/\//i.test(href) || href.startsWith("mailto:") || href.startsWith("tel:");
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

/** Safe JSON for <script type="application/ld+json">. */
export function jsonLdString(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

/** For non-React code that needs to know about reduced motion. */
export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
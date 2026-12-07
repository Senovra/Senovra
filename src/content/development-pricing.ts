import {
  developmentCategories,
  type DevCategoryId,
  type DevTone,
} from "@/content/development-categories";
import { enquiryHref } from "@/content/pricing";

/**
 * ─────────────────────────────────────────────────────────────
 *  DEVELOPMENT PRICING (HIDDEN UNTIL APPROVED)
 * ─────────────────────────────────────────────────────────────
 *  Every category starts hidden and empty. NO figure is published
 *  until ALL of these are true for that category:
 *
 *    1. DEVELOPMENT_PRICING_ENABLED (below) is true.
 *    2. The category has  visible: true.
 *    3. The category has  approved: true  (Senovra approved this figure).
 *    4. `from` is set (and `to` too if kind is "range").
 *    5. `scopeNote` explains the scope the price assumes.
 *
 *  Anything missing = the category shows its enquiry-only design.
 *
 *  IMPORTANT: this repository is public. Anything you type into this
 *  file is readable on GitHub once you push it, even while hidden.
 *  Enter a figure only when you are ready to publish it, and never
 *  add costs, margins, calculations or internal notes here.
 *
 *  Example of a published entry:
 *    "landing-pages": {
 *      visible: true, approved: true, kind: "starting",
 *      from: 0, to: null, currency: "USD",
 *      scopeNote: "a single page with the sections and content described in your proposal.",
 *    },
 *  (replace 0 with the approved amount)
 * ─────────────────────────────────────────────────────────────
 */

/** Master switch. While false, no development price appears anywhere. */
export const DEVELOPMENT_PRICING_ENABLED = false;

export interface DevPriceConfig {
  visible: boolean;
  approved: boolean;
  kind: "starting" | "range";
  from: number | null;
  to: number | null;
  currency: "USD";
  scopeNote: string;
}

const EMPTY: DevPriceConfig = {
  visible: false,
  approved: false,
  kind: "starting",
  from: null,
  to: null,
  currency: "USD",
  scopeNote: "",
};

export const developmentPricing: Record<DevCategoryId, DevPriceConfig> = {
  "landing-pages": { ...EMPTY },
  "business-websites": { ...EMPTY },
  "corporate-websites": { ...EMPTY },
  "e-commerce-websites": { ...EMPTY },
  "web-applications": { ...EMPTY },
  "custom-software": { ...EMPTY },
};

/* ---------------- What the website is allowed to show ---------------- */

export interface PublicDevPrice {
  label: string;
  text: string;
  scopeNote: string;
}

export interface PublicDevCategory {
  id: DevCategoryId;
  name: string;
  description: string;
  tone: DevTone;
  href: string;
  price: PublicDevPrice | null;
}

function isAmount(value: number | null): value is number {
  return typeof value === "number" && Number.isFinite(value) && value > 0;
}

function money(amount: number, currency: string): string {
  return `${currency} ${new Intl.NumberFormat("en-US").format(amount)}`;
}

function toPublicPrice(config: DevPriceConfig): PublicDevPrice | null {
  if (!DEVELOPMENT_PRICING_ENABLED || !config.visible || !config.approved) return null;
  if (config.scopeNote.trim() === "") return null;
  if (!isAmount(config.from)) return null;

  if (config.kind === "range") {
    if (!isAmount(config.to) || config.to < config.from) return null;
    return {
      label: "Estimated project range",
      text: `${money(config.from, config.currency)} – ${money(config.to, config.currency)}`,
      scopeNote: config.scopeNote.trim(),
    };
  }

  return {
    label: "Indicative starting price",
    text: `From ${money(config.from, config.currency)}`,
    scopeNote: config.scopeNote.trim(),
  };
}

/** The only function the website uses. Returns safe, display-ready data. */
export function getPublicDevelopmentPricing(): PublicDevCategory[] {
  return developmentCategories.map((category) => ({
    id: category.id,
    name: category.name,
    description: category.description,
    tone: category.tone,
    href: enquiryHref(`dev-${category.id}`),
    price: toPublicPrice(developmentPricing[category.id]),
  }));
}

export function hasPublishedDevelopmentPrices(): boolean {
  return getPublicDevelopmentPricing().some((category) => category.price !== null);
}
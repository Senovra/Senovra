/**
 * Development categories and the wording around them. This file contains NO
 * prices, so it is safe to use anywhere on the site.
 * The prices themselves live in development-pricing.ts.
 */
export type DevCategoryId =
  | "landing-pages"
  | "business-websites"
  | "corporate-websites"
  | "e-commerce-websites"
  | "web-applications"
  | "custom-software";

export type DevTone = "gold" | "rose" | "violet" | "teal" | "sky";

export interface DevelopmentCategory {
  id: DevCategoryId;
  name: string;
  tone: DevTone;
  description: string;
}

export const developmentCategories: DevelopmentCategory[] = [
  {
    id: "landing-pages",
    name: "Landing Pages",
    tone: "gold",
    description:
      "A focused, single-page website built around one goal, such as presenting a product, a service or a campaign.",
  },
  {
    id: "business-websites",
    name: "Business Websites",
    tone: "teal",
    description: "A multi-page website that presents a business, its services and how to get in touch.",
  },
  {
    id: "corporate-websites",
    name: "Corporate Websites",
    tone: "violet",
    description:
      "A larger, structured website for an established organisation, built around its brand, content and credibility.",
  },
  {
    id: "e-commerce-websites",
    name: "E-commerce Websites",
    tone: "rose",
    description: "An online store with a product catalogue, a considered shopping experience and checkout.",
  },
  {
    id: "web-applications",
    name: "Web Applications",
    tone: "sky",
    description:
      "Custom software that runs in the browser: portals, dashboards and platforms with sign-in and data.",
  },
  {
    id: "custom-software",
    name: "Custom Software Solutions",
    tone: "gold",
    description:
      "Business-specific systems shaped around how an organisation works, from workflow tools to integrations.",
  },
];

/** Required wording. Shown on the pricing page beneath the development section. */
export const DEVELOPMENT_DISCLAIMER =
  "All development prices shown are indicative starting prices or estimated ranges provided for initial budgeting purposes only. Final project pricing is determined after reviewing your requirements, scope and technical specifications. A formal quotation will be provided for your approval before any project commitment is made. Displayed prices do not constitute a binding offer or guarantee of final project cost.";

export const quotationFactors: string[] = [
  "Confirmed requirements",
  "Functionality",
  "Design complexity",
  "Number of pages",
  "Integrations",
  "Content requirements",
  "Technical architecture",
  "Other project-specific factors",
];

export const beforeWeQuote: string[] = [
  "Every project begins with a requirements assessment. A formal quotation can only be issued after it.",
  "A starting price applies only to the scope and assumptions described alongside it. It does not mean every feature is included.",
  "Senovra assesses suitability, technical feasibility, budget alignment, resource availability and scope before accepting a project.",
  "Additional features, scope changes, integrations or requirements outside an approved proposal may result in a revised quotation and timeline.",
  "Selecting a category or sending an enquiry does not confirm that a project has been accepted or reserve development resources.",
];
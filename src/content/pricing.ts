import { developmentCategories } from "@/content/development-categories";
import type { ContactTopic, Faq } from "@/types";

/**
 * MAINTENANCE PRICING AND PRICING WORDING LIVE HERE. Change a price, an
 * allowance or a sentence and every place that shows it updates.
 * Prices are starting prices in USD per month.
 * (Development prices are separate: see development-pricing.ts.)
 */

export type PlanTone = "gold" | "rose" | "violet" | "teal" | "sky";

export interface Plan {
  id: "basic" | "standard" | "premium" | "custom-maintenance";
  name: string;
  /** null = quoted individually. */
  price: number | null;
  audience: string;
  summary: string;
  includes: string[];
  /** Shows a "Most Popular" tag. */
  popular?: boolean;
  tone: PlanTone;
  cta: string;
}

export const plans: Plan[] = [
  {
    id: "basic",
    name: "Basic",
    price: 25,
    audience: "Smaller websites",
    summary: "Essential care for smaller websites.",
    tone: "teal",
    includes: [
      "Monthly availability and technical checks",
      "Scheduled dependency updates",
      "Basic security checks",
      "Minor bug fixes (up to 1 hour / month)",
      "2 minor content update requests",
      "Backup verification where supported",
    ],
    cta: "Enquire about Basic",
  },
  {
    id: "standard",
    name: "Standard",
    price: 65,
    audience: "Business & corporate websites",
    summary: "Regular attention for active business and corporate websites.",
    popular: true,
    tone: "gold",
    includes: [
      "Everything in Basic",
      "Weekly availability checks",
      "More frequent technical monitoring",
      "Up to 3 hours of minor fixes",
      "5 content update requests",
      "Monthly backup verification",
      "Quarterly performance reviews",
      "Priority support",
    ],
    cta: "Enquire about Standard",
  },
  {
    id: "premium",
    name: "Premium",
    price: 150,
    audience: "Advanced websites",
    summary: "Closer attention for advanced websites that need more care.",
    tone: "violet",
    includes: [
      "Everything in Standard",
      "Enhanced monitoring and security reviews",
      "Up to 6 hours of minor fixes",
      "10 content update requests",
      "More frequent backup verification",
      "Monthly performance reviews",
      "Highest support priority",
    ],
    cta: "Enquire about Premium",
  },
  {
    id: "custom-maintenance",
    name: "Custom Maintenance",
    price: null,
    audience: "Complex platforms",
    summary:
      "Tailored maintenance for complex web applications, marketplaces and specialised platforms.",
    tone: "rose",
    includes: [
      "Arrangements shaped around your platform",
      "Scope, allowances and support agreed with you",
      "Quoted individually after a conversation",
    ],
    cta: "Request a quote",
  },
];

/* ---------------- Comparison ---------------- */

export interface ComparisonRow {
  label: string;
  /** Basic, Standard, Premium. "—" means not included. */
  values: [string, string, string];
}

export const comparisonRows: ComparisonRow[] = [
  { label: "Availability monitoring frequency", values: ["Monthly check", "Weekly checks", "Enhanced monitoring"] },
  { label: "Security checks", values: ["Basic security checks", "Basic security checks", "Enhanced security reviews"] },
  { label: "Technical monitoring", values: ["Monthly technical checks", "More frequent monitoring", "Enhanced monitoring"] },
  { label: "Monthly minor-fix allowance", values: ["Up to 1 hour", "Up to 3 hours", "Up to 6 hours"] },
  { label: "Content update requests", values: ["2 per month", "5 per month", "10 per month"] },
  { label: "Backup verification", values: ["Where supported", "Monthly", "More frequent"] },
  { label: "Performance reviews", values: ["—", "Quarterly", "Monthly"] },
  { label: "Support priority", values: ["Standard", "Priority", "Highest priority"] },
];

/* ---------------- Additional services (always separately quoted) ---------------- */

export interface ExtraService {
  id: string;
  name: string;
  text: string;
}

export const extraServices: ExtraService[] = [
  { id: "additional-development-hours", name: "Additional development hours", text: "Extra development time when a request goes beyond your monthly allowance." },
  { id: "new-page-development", name: "New page development", text: "New pages designed and built to match your existing website." },
  { id: "website-redesigns", name: "Website redesigns", text: "A fresh design and structure for an existing website." },
  { id: "performance-optimisation", name: "Performance optimisation", text: "Focused work to make a slow website faster." },
  { id: "security-improvements", name: "Security improvements", text: "Hardening and fixes beyond routine security checks." },
  { id: "third-party-integrations", name: "Third-party integrations", text: "Connecting your website to the other tools and services you use." },
  { id: "website-migration", name: "Website migration", text: "Moving a website to new hosting or a new platform." },
  { id: "emergency-technical-assistance", name: "Emergency technical assistance", text: "Urgent technical help when something goes wrong." },
];

/* ---------------- Billing, exclusions, custom development ---------------- */

export const billingNotes: Array<{ title: string; text: string }> = [
  { title: "Recurring monthly", text: "Maintenance packages are recurring monthly services." },
  { title: "Starting prices", text: "Prices are starting prices in US dollars. The final quotation may depend on your website’s requirements." },
  { title: "Annual billing", text: "Annual billing may be offered as an alternative. Any annual terms would be confirmed in your quotation; no annual discount is advertised." },
  { title: "Changes and cancellation", text: "Package changes and cancellations are subject to the agreed service terms." },
  { title: "Taxes", text: "Applicable taxes are to be confirmed. Your quotation will state clearly whether they are included or excluded." },
  { title: "No online checkout", text: "Payments are not taken on this website. Every package starts with an enquiry and a written quotation." },
];

export const notIncluded: string[] = [
  "Domain registration and renewal",
  "Hosting subscriptions",
  "Premium plugins, software licences and third-party subscriptions",
  "Major redesigns or new features",
  "Substantial development work",
  "Third-party platform fees",
];

export const allowanceNotes: string[] = [
  "Monthly maintenance hours are allowances, not unlimited support.",
  "Unused hours do not roll over to the next month.",
  "Content update requests are minor changes to existing content, not the creation of new pages.",
];

export const customDevelopment = {
  title: "Not sure which category fits?",
  paragraphs: [
    "Custom websites, web applications, e-commerce platforms and specialised software are scoped and quoted individually, according to their requirements, complexity and functionality.",
    "A complete custom website can’t be bought at the monthly maintenance rates. Tell us what you want to build and we’ll arrange a requirements assessment before preparing a formal quotation.",
  ],
  quoted: ["Custom websites", "Web applications", "E-commerce platforms", "Specialised software solutions"],
  cta: "Request a Custom Quote",
};

/* ---------------- FAQs ---------------- */

export const pricingFaqs: Faq[] = [
  {
    question: "How much does a new website or software project cost?",
    answer: "Development projects are quoted individually after a requirements assessment. Any indicative prices shown are for initial budgeting only and are not a quotation, a binding offer or a guarantee of final cost.",
  },
  {
    question: "Does sending an enquiry commit me or reserve Senovra’s time?",
    answer: "No. Sending an enquiry does not confirm that a project has been accepted or reserve development resources. A formal quotation is provided for your approval before any commitment is made.",
  },
  {
    question: "Can I change my maintenance package later?",
    answer: "Yes, you can ask to move to a different package. Package changes are subject to the agreed service terms.",
  },
  {
    question: "Can I cancel my maintenance plan?",
    answer: "Maintenance is a recurring monthly service. Cancellation is subject to the agreed service terms, which are confirmed in your quotation.",
  },
  {
    question: "What happens if I exceed my monthly maintenance hours?",
    answer: "Monthly hours are allowances, not unlimited support. Work beyond your allowance is quoted separately.",
  },
  {
    question: "Do unused hours carry forward?",
    answer: "No. Unused hours do not roll over to the following month.",
  },
  {
    question: "Do I need to purchase hosting through Senovra?",
    answer: "Hosting subscriptions are not included in the maintenance packages. Tell us where your website is hosted when you enquire and we’ll confirm how maintenance would work.",
  },
  {
    question: "Can Senovra maintain a website developed by another company?",
    answer: "Senovra can review a website built by another company and confirm whether and how it can be maintained. Contact us with the details of the website.",
  },
  {
    question: "How are additional development requests charged?",
    answer: "Additional development, such as new pages, redesigns, integrations or extra hours, is separately quoted based on the scope of the work. There is no fixed price list.",
  },
  {
    question: "Are domain and hosting costs included?",
    answer: "No. Domain registration and renewal, and hosting subscriptions, are not included in the monthly maintenance packages.",
  },
];

/* ---------------- Enquiry hand-off to the contact page ---------------- */

export interface EnquiryOption {
  id: string;
  label: string;
  kind: "plan" | "extra" | "development";
  topic: ContactTopic;
  /** Set for the development categories. */
  categoryId?: string;
}

export const contactTopics: Array<{ value: ContactTopic; label: string }> = [
  { value: "project", label: "New website or software project" },
  { value: "maintenance", label: "Website maintenance plan" },
  { value: "additional", label: "Additional service" },
  { value: "other", label: "Something else" },
];

export const enquiryOptions: EnquiryOption[] = [
  ...developmentCategories.map((category) => ({
    id: `dev-${category.id}`,
    label: category.name,
    kind: "development" as const,
    topic: "project" as const,
    categoryId: category.id,
  })),
  ...plans.map((plan) => ({
    id: plan.id,
    label: plan.price === null ? "Custom maintenance quotation" : `${plan.name} maintenance plan`,
    kind: "plan" as const,
    topic: "maintenance" as const,
  })),
  ...extraServices.map((service) => ({
    id: service.id,
    label: service.name,
    kind: "extra" as const,
    topic: "additional" as const,
  })),
  { id: "custom-development", label: "Custom development quotation", kind: "development", topic: "project" },
];

export function resolveEnquiry(id: string | null | undefined): EnquiryOption | null {
  if (!id) return null;
  return enquiryOptions.find((option) => option.id === id) ?? null;
}

/** Link to the contact form with a package, category or service pre-selected. */
export function enquiryHref(id: string): string {
  return `/contact/?enquiry=${id}#enquiry`;
}
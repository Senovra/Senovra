/**
 * The questions and answers in the project planner. Edit the wording or the
 * options here. There are no prices anywhere in the planner.
 */
export interface PlannerOption {
  id: string;
  label: string;
  hint?: string;
  /** Choosing this clears the other options (e.g. "Nothing yet"). */
  exclusive?: boolean;
}

export const plannerSteps = [
  { id: "type", title: "What are you looking for?", hint: "Pick the closest match. You can add detail later." },
  { id: "features", title: "What should it do?", hint: "Choose everything that applies, or skip this step." },
  { id: "have", title: "What do you already have?", hint: "This helps us understand where you are starting from." },
  { id: "timing", title: "When would you like to start?", hint: "A preference only. It isn’t a promise on either side." },
  { id: "details", title: "How can we reach you?", hint: "So we can reply to your enquiry." },
  { id: "review", title: "Check and send", hint: "Review your answers, then choose how to send them." },
] as const;

export const projectTypes: PlannerOption[] = [
  { id: "landing-pages", label: "Landing page", hint: "One focused page" },
  { id: "business-websites", label: "Business website", hint: "Several pages about your business" },
  { id: "corporate-websites", label: "Corporate website", hint: "A larger, structured website" },
  { id: "e-commerce-websites", label: "E-commerce website", hint: "An online store" },
  { id: "web-applications", label: "Web application", hint: "Portals, dashboards and platforms" },
  { id: "custom-software", label: "Custom software", hint: "A system shaped around how you work" },
  { id: "maintenance", label: "Maintenance for an existing website", hint: "Updates, fixes and support" },
  { id: "unsure", label: "Not sure yet", hint: "Help me work it out" },
];

export const featureOptions: PlannerOption[] = [
  { id: "contact-form", label: "Contact or enquiry form" },
  { id: "accounts", label: "User accounts and logins" },
  { id: "payments", label: "Online payments" },
  { id: "admin", label: "Admin dashboard" },
  { id: "bookings", label: "Bookings or scheduling" },
  { id: "integrations", label: "Connections to other systems or tools" },
  { id: "reports", label: "Reports or analytics dashboards" },
  { id: "languages", label: "More than one language" },
  { id: "blog", label: "Blog or news section" },
  { id: "search", label: "Search" },
];

export const haveOptions: PlannerOption[] = [
  { id: "logo", label: "Logo and brand colours" },
  { id: "content", label: "Written content" },
  { id: "designs", label: "Designs or mockups" },
  { id: "media", label: "Photos or videos" },
  { id: "domain", label: "A domain name" },
  { id: "hosting", label: "Hosting" },
  { id: "existing", label: "An existing website to improve or replace" },
  { id: "none", label: "Nothing yet", exclusive: true },
];

export const timingOptions: PlannerOption[] = [
  { id: "asap", label: "As soon as possible" },
  { id: "1-3-months", label: "Within the next 1–3 months" },
  { id: "later", label: "Later this year" },
  { id: "exploring", label: "Just exploring for now" },
];

export const plannerDisclaimer =
  "Sending this does not confirm that a project has been accepted or reserve development resources. No price is shown or implied here: a formal quotation follows a requirements assessment. Your preferred start is a preference, not a promise on either side.";
import { STATUS_META } from "@/components/ui/StatusBadge";
import { siteConfig } from "@/config/site";
import { principles } from "@/content/about";
import { DEVELOPMENT_DISCLAIMER } from "@/content/development-categories";
import { getPublicDevelopmentPricing } from "@/content/development-pricing";
import { contactFaqs, homeFaqs, maintenanceFaqs, servicesFaqs } from "@/content/faqs";
import {
  allowanceNotes,
  billingNotes,
  customDevelopment,
  extraServices,
  notIncluded,
  plans,
  pricingFaqs,
} from "@/content/pricing";
import { projects, projectHref } from "@/content/projects";
import { processSteps } from "@/content/process";
import { services } from "@/content/services";
import { absoluteUrl } from "@/lib/utils";

export const dynamic = "force-static";

/** /llms-full.txt: the expanded version, with full service, pricing, project and FAQ detail. */
export function GET() {
  const faqs = [...homeFaqs, ...servicesFaqs, ...maintenanceFaqs, ...contactFaqs, ...pricingFaqs];
  const seen = new Set<string>();
  const uniqueFaqs = faqs.filter((faq) => (seen.has(faq.question) ? false : (seen.add(faq.question), true)));
  const developmentCategories = getPublicDevelopmentPricing();

  const lines: string[] = [
    `# ${siteConfig.name}: full details`,
    "",
    `> ${siteConfig.description}`,
    "",
    "## Company facts",
    `- Name: ${siteConfig.name}`,
    `- Tagline: ${siteConfig.tagline}`,
    `- Founded: ${siteConfig.foundingYear}`,
    `- Location: ${siteConfig.address.locality}, ${siteConfig.address.country}`,
    `- Website: ${absoluteUrl("/")}`,
    `- General enquiries, new projects and maintenance plans: ${siteConfig.email}`,
    `- Support for websites built by Senovra: ${siteConfig.supportEmail}`,
    `- Phone: ${siteConfig.phone}`,
    `- LinkedIn: ${siteConfig.social.linkedin}`,
    ...(siteConfig.social.instagram ? [`- Instagram: ${siteConfig.social.instagram}`] : []),
    "- Focus: custom websites, web applications, business software, and website maintenance and support",
    "- Not offered: native mobile app development, branding and logo design",
    "",
    "## Services",
    ...services.flatMap((service) => [
      "",
      `### ${service.name}`,
      `URL: ${absoluteUrl(service.href.split("#")[0])}${service.href.includes("#") ? `#${service.slug}` : ""}`,
      service.answer,
      service.description,
      `Covers: ${service.capabilities.join("; ")}.`,
      `Technologies: ${service.technologies.join(", ")}.`,
    ]),
    "",
    "## Pricing",
    `URL: ${absoluteUrl("/pricing/")}`,
    "",
    "### Website and software development",
    "Development projects are scoped and quoted individually after a requirements assessment. Categories: " +
      developmentCategories.map((category) => category.name).join("; ") +
      ".",
    ...developmentCategories
      .filter((category) => category.price !== null)
      .map(
        (category) =>
          `- ${category.name}: ${category.price?.label}: ${category.price?.text}. This price applies only to: ${category.price?.scopeNote}`,
      ),
    DEVELOPMENT_DISCLAIMER,
    "",
    "### Website maintenance plans",
    "Maintenance plans are recurring monthly services. Prices are starting prices in US dollars; the final quotation may depend on the website's requirements. No online payment is taken on the website.",
    ...plans.flatMap((plan) => [
      "",
      `#### ${plan.name}${plan.price !== null ? `: from USD ${plan.price} per month` : ": custom quotation"}`,
      `For: ${plan.audience}. ${plan.summary}`,
      ...plan.includes.map((item) => `- ${item}`),
    ]),
    "",
    "### Additional services (separately quoted, no fixed prices)",
    ...extraServices.map((service) => `- ${service.name}: ${service.text}`),
    "",
    "### Not included in the monthly plans",
    ...notIncluded.map((item) => `- ${item}`),
    ...allowanceNotes.map((note) => `- ${note}`),
    "",
    "### Billing and pricing information",
    ...billingNotes.map((note) => `- ${note.title}: ${note.text}`),
    "",
    "### Custom quotations",
    ...customDevelopment.paragraphs,
    "",
    "## Projects",
    ...projects.flatMap((project) => [
      "",
      `### ${project.name}`,
      `Status: ${STATUS_META[project.status].label}`,
      `Category: ${project.category}`,
      `URL: ${absoluteUrl(projectHref(project))}`,
      ...project.description,
      ...(project.restricted || project.technologies.length === 0
        ? []
        : [`Technologies: ${project.technologies.join(", ")}.`]),
    ]),
    "",
    "## How Senovra works",
    ...processSteps.map((step) => `- ${step.title}: ${step.summary}`),
    "",
    "## Development principles",
    ...principles.map((principle) => `- ${principle.title}: ${principle.text}`),
    "",
    "## Frequently asked questions",
    ...uniqueFaqs.flatMap((faq) => ["", `Q: ${faq.question}`, `A: ${faq.answer}`]),
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
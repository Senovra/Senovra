import { STATUS_META } from "@/components/ui/StatusBadge";
import { siteConfig } from "@/config/site";
import { plans } from "@/content/pricing";
import { featuredProjects, projectHref } from "@/content/projects";
import { services } from "@/content/services";
import { absoluteUrl } from "@/lib/utils";

export const dynamic = "force-static";

/** /llms.txt: a concise, AI-readable summary of Senovra (see llmstxt.org). */
export function GET() {
  const priced = plans
    .filter((plan) => plan.price !== null)
    .map((plan) => `${plan.name} from USD ${plan.price}/month`)
    .join("; ");

  const lines: string[] = [
    `# ${siteConfig.name}`,
    "",
    `> ${siteConfig.name} is a web development and software company based in ${siteConfig.address.locality}, ${siteConfig.address.country}, founded in ${siteConfig.foundingYear}. It builds custom websites, web applications and business software, and provides website maintenance and ongoing support. Tagline: ${siteConfig.tagline}`,
    "",
    "Senovra does not offer native mobile app development, branding or logo design.",
    "",
    "## Services",
    ...services.map(
      (service) => `- [${service.name}](${absoluteUrl(service.href.split("#")[0])}): ${service.short}`,
    ),
    "",
    "## Pricing",
    `- [Pricing](${absoluteUrl("/pricing/")}): Website maintenance plans: ${priced}; Custom Maintenance by quotation. Custom development is quoted individually.`,
    "",
    "## Work",
    ...featuredProjects.map(
      (project) =>
        `- [${project.name}](${absoluteUrl(projectHref(project))}): ${project.summary} Status: ${STATUS_META[project.status].label}.`,
    ),
    "",
    "## Company",
    `- [About](${absoluteUrl("/about/")}): Who Senovra is, its philosophy and development principles.`,
    `- [Contact](${absoluteUrl("/contact/")}): How to start a project.`,
    "",
    "## Contact",
    `- General enquiries, new projects and maintenance plans: ${siteConfig.email}`,
    `- Support for websites built by Senovra: ${siteConfig.supportEmail}`,
    `- Phone: ${siteConfig.phone}`,
    `- LinkedIn: ${siteConfig.social.linkedin}`,
    "",
    "## Optional",
    `- [Full details for AI assistants](${absoluteUrl("/llms-full.txt")}): Expanded service, pricing, project and FAQ information.`,
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
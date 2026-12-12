import { siteConfig } from "@/config/site";

/** A WhatsApp chat link to Senovra's number with the message already typed. */
export function whatsappUrl(message: string): string {
  return `https://wa.me/${siteConfig.whatsapp.number}?text=${encodeURIComponent(message)}`;
}

/** The ready-typed message, chosen by the page the visitor is on. */
export function whatsappMessageFor(pathname: string): string {
  const path = pathname.replace(/\/+$/, "") || "/";

  if (path === "/pricing") return "Hi Senovra, I have a question about your pricing and maintenance plans.";
  if (path.startsWith("/services/website-maintenance")) return "Hi Senovra, I’d like to ask about website maintenance.";
  if (path.startsWith("/services")) return "Hi Senovra, I’d like to ask about your services.";
  if (path.startsWith("/portfolio")) return "Hi Senovra, I saw your work and I’d like to discuss a project.";
  return "Hi Senovra, I’d like to discuss a project.";
}
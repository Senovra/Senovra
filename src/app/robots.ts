import type { MetadataRoute } from "next";
import { MAINTENANCE_MODE } from "@/config/maintenance";
import { siteConfig } from "@/config/site";

export const dynamic = "force-static";

/** AI search and assistant crawlers, explicitly welcomed so Senovra can appear in AI answers. */
const AI_CRAWLERS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "anthropic-ai",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "Amazonbot",
  "CCBot",
  "Meta-ExternalAgent",
];

export default function robots(): MetadataRoute.Robots {
  // While maintenance mode is on, ask every crawler to stay away.
  if (MAINTENANCE_MODE) {
    return { rules: [{ userAgent: "*", disallow: "/" }] };
  }

  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/maintenance/"] },
      { userAgent: AI_CRAWLERS, allow: "/", disallow: ["/maintenance/"] },
    ],
    sitemap: `${siteConfig.url}/sitemap.xml`,
    host: siteConfig.url,
  };
}
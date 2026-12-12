import type { MetadataRoute } from "next";
import { featuredProjects } from "@/content/projects";
import { absoluteUrl } from "@/lib/utils";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    { url: absoluteUrl("/"), lastModified, changeFrequency: "monthly", priority: 1 },
    { url: absoluteUrl("/portfolio/"), lastModified, changeFrequency: "monthly", priority: 0.9 },
    ...featuredProjects.map((project) => ({
      url: absoluteUrl(`/portfolio/${project.slug}/`),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: project.flagship ? 0.9 : 0.7,
    })),
    { url: absoluteUrl("/services/"), lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: absoluteUrl("/services/website-maintenance/"), lastModified, changeFrequency: "monthly", priority: 0.7 },
    { url: absoluteUrl("/pricing/"), lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: absoluteUrl("/planner/"), lastModified, changeFrequency: "monthly", priority: 0.6 },
    { url: absoluteUrl("/about/"), lastModified, changeFrequency: "yearly", priority: 0.7 },
    { url: absoluteUrl("/contact/"), lastModified, changeFrequency: "yearly", priority: 0.8 },
    { url: absoluteUrl("/privacy/"), lastModified, changeFrequency: "yearly", priority: 0.2 },
    { url: absoluteUrl("/terms/"), lastModified, changeFrequency: "yearly", priority: 0.2 },
  ];
}
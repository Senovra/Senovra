import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { iconUrl } from "@/lib/seo";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  const small = iconUrl(192);
  const large = iconUrl(512);

  return {
    name: siteConfig.name,
    short_name: siteConfig.name,
    description: siteConfig.description,
    start_url: "/",
    display: "browser",
    lang: siteConfig.locale,
    background_color: siteConfig.themeColor,
    theme_color: siteConfig.themeColor,
    icons:
      small && large
        ? [
            { src: small, sizes: "192x192", type: "image/png", purpose: "any" },
            { src: large, sizes: "512x512", type: "image/png", purpose: "any" },
          ]
        : [],
  };
}
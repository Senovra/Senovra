import type { Metadata, Viewport } from "next";
import { assets } from "@/config/cloudinary-assets";
import { MAINTENANCE_MODE } from "@/config/maintenance";
import { siteConfig } from "@/config/site";
import { hasAsset, imageUrl } from "@/lib/cloudinary";
import { absoluteUrl } from "@/lib/utils";

const NAVY = "rgb:050816";

/** Browser-tab / home-screen icon, built from the Cloudinary globe. */
export function iconUrl(size: number, solid = false): string {
  if (!hasAsset(assets.logoGlobe.src)) return "";
  return imageUrl(assets.logoGlobe.src, {
    width: size,
    height: size,
    crop: "pad",
    format: "png",
    background: solid ? NAVY : "transparent",
  });
}

export interface SocialImage {
  url: string;
  width: number;
  height: number;
  alt: string;
}

/** 1200x630 sharing image: the social slot, else the navy logo, else none. */
export function socialImage(): SocialImage | null {
  const useSocial = hasAsset(assets.social.src);
  const slot = useSocial ? assets.social : hasAsset(assets.logoFullNavy.src) ? assets.logoFullNavy : null;
  if (!slot) return null;
  return {
    url: imageUrl(slot.src, {
      width: 1200,
      height: 630,
      crop: useSocial ? "fill" : "pad",
      format: "jpg",
      background: NAVY,
    }),
    width: 1200,
    height: 630,
    alt: slot.alt,
  };
}

function robotsRule(noIndex = false): Metadata["robots"] {
  if (noIndex || MAINTENANCE_MODE) return { index: false, follow: false };
  return {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  };
}

function buildIcons(): Metadata["icons"] {
  if (!hasAsset(assets.logoGlobe.src)) return undefined;
  return {
    icon: [
      { url: iconUrl(32), sizes: "32x32", type: "image/png" },
      { url: iconUrl(192), sizes: "192x192", type: "image/png" },
    ],
    apple: [{ url: iconUrl(180, true), sizes: "180x180", type: "image/png" }],
  };
}

/** Defaults inherited by every page (used in the root layout). */
const image = socialImage();

export const rootMetadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: siteConfig.homeTitle, template: `%s | ${siteConfig.name}` },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  category: "technology",
  keywords: [...siteConfig.keywords],
  referrer: "origin-when-cross-origin",
  formatDetection: { email: false, address: false, telephone: false },
  robots: robotsRule(),
  icons: buildIcons(),
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    locale: siteConfig.ogLocale,
    title: siteConfig.homeTitle,
    description: siteConfig.description,
    url: absoluteUrl("/"),
    images: image ? [image] : undefined,
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.homeTitle,
    description: siteConfig.description,
    images: image ? [image.url] : undefined,
  },
  verification: {
    google: siteConfig.verification.google || undefined,
    other: siteConfig.verification.bing ? { "msvalidate.01": siteConfig.verification.bing } : undefined,
  },
};

export const siteViewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: siteConfig.themeColor,
  colorScheme: "dark",
};

export interface PageMetaInput {
  title: string;
  description: string;
  /** Route path, e.g. "/about/". */
  path: string;
  keywords?: string[];
  noIndex?: boolean;
  type?: "website" | "article";
}

/** Per-page metadata with canonical URL, Open Graph and Twitter cards. */
export function buildMetadata(input: PageMetaInput): Metadata {
  const isHome = input.path === "/";
  const url = absoluteUrl(input.path);
  const shareTitle = isHome ? input.title : `${input.title} | ${siteConfig.name}`;
  const shareImage = socialImage();

  return {
    title: isHome ? { absolute: input.title } : input.title,
    description: input.description,
    keywords: input.keywords,
    alternates: { canonical: url },
    robots: robotsRule(input.noIndex),
    openGraph: {
      type: input.type ?? "website",
      siteName: siteConfig.name,
      locale: siteConfig.ogLocale,
      title: shareTitle,
      description: input.description,
      url,
      images: shareImage ? [shareImage] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: shareTitle,
      description: input.description,
      images: shareImage ? [shareImage.url] : undefined,
    },
  };
}
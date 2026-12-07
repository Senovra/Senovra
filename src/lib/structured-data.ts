import { assets } from "@/config/cloudinary-assets";
import { siteConfig } from "@/config/site";
import type { Plan } from "@/content/pricing";
import { hasAsset, imageUrl } from "@/lib/cloudinary";
import { absoluteUrl } from "@/lib/utils";
import type { Faq } from "@/types";

/**
 * Structured data (JSON-LD) builders. They describe Senovra, its services,
 * pricing and projects in a form search engines and AI assistants can read
 * directly (SEO, GEO, AEO).
 */
export type JsonLd = Record<string, unknown>;

export const ORGANIZATION_ID = `${siteConfig.url}/#organization`;
export const WEBSITE_ID = `${siteConfig.url}/#website`;

export const KNOWS_ABOUT = [
  "Website development",
  "Web application development",
  "UI/UX design",
  "E-commerce development",
  "Custom software development",
  "Website maintenance and support",
] as const;

export function graph(...nodes: Array<JsonLd | null | undefined>): JsonLd {
  return {
    "@context": "https://schema.org",
    "@graph": nodes.filter((node): node is JsonLd => Boolean(node)),
  };
}

function logoNode(): JsonLd | undefined {
  if (!hasAsset(assets.logoGlobe.src)) return undefined;
  const url = imageUrl(assets.logoGlobe.src, {
    width: 512,
    height: 512,
    crop: "pad",
    format: "png",
    background: "transparent",
  });
  return { "@type": "ImageObject", url, width: 512, height: 512 };
}

export interface ServiceLite {
  name: string;
  description: string;
}

export function organizationSchema(services: ServiceLite[] = []): JsonLd {
  return {
    "@type": ["Organization", "ProfessionalService"],
    "@id": ORGANIZATION_ID,
    name: siteConfig.name,
    url: absoluteUrl("/"),
    slogan: siteConfig.tagline,
    description: siteConfig.description,
    foundingDate: String(siteConfig.foundingYear),
    email: siteConfig.email,
    telephone: siteConfig.phone,
    logo: logoNode(),
    image: logoNode(),
    address: {
      "@type": "PostalAddress",
      addressLocality: siteConfig.address.locality,
      addressCountry: siteConfig.address.countryCode,
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "sales",
        email: siteConfig.email,
        telephone: siteConfig.phone,
        availableLanguage: ["English"],
      },
      {
        "@type": "ContactPoint",
        contactType: "customer support",
        email: siteConfig.supportEmail,
        availableLanguage: ["English"],
      },
    ],
    sameAs: [siteConfig.social.linkedin],
    knowsAbout: [...KNOWS_ABOUT],
    hasOfferCatalog: services.length
      ? {
          "@type": "OfferCatalog",
          name: `${siteConfig.name} services`,
          itemListElement: services.map((service) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: service.name,
              description: service.description,
            },
          })),
        }
      : undefined,
  };
}

export function websiteSchema(): JsonLd {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: absoluteUrl("/"),
    name: siteConfig.name,
    description: siteConfig.description,
    inLanguage: siteConfig.locale,
    publisher: { "@id": ORGANIZATION_ID },
  };
}

export type PageType = "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage";

export function webPageSchema(input: {
  name: string;
  description: string;
  path: string;
  type?: PageType;
}): JsonLd {
  const url = absoluteUrl(input.path);
  return {
    "@type": input.type ?? "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: input.name,
    description: input.description,
    inLanguage: siteConfig.locale,
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORGANIZATION_ID },
  };
}

export function breadcrumbSchema(items: Array<{ name: string; path: string }>): JsonLd {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function faqSchema(faqs: Faq[]): JsonLd {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

export function serviceSchema(input: { name: string; description: string; path: string }): JsonLd {
  const url = absoluteUrl(input.path);
  return {
    "@type": "Service",
    "@id": `${url}#service`,
    name: input.name,
    serviceType: input.name,
    description: input.description,
    url,
    provider: { "@id": ORGANIZATION_ID },
  };
}

/** Monthly maintenance plans with their starting prices (USD). */
export function maintenancePlansSchema(plans: Plan[], path: string): JsonLd {
  const url = absoluteUrl(path);
  return {
    "@type": "Service",
    "@id": `${url}#maintenance-plans`,
    name: "Website maintenance plans",
    serviceType: "Website maintenance",
    url,
    provider: { "@id": ORGANIZATION_ID },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Website maintenance plans",
      itemListElement: plans
        .filter((plan) => plan.price !== null)
        .map((plan) => ({
          "@type": "Offer",
          name: `${plan.name} website maintenance`,
          description: `${plan.summary} Starting price per month.`,
          price: String(plan.price),
          priceCurrency: "USD",
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            price: plan.price,
            priceCurrency: "USD",
            unitText: "month",
          },
        })),
    },
  };
}

export function itemListSchema(items: Array<{ name: string; path: string }>): JsonLd {
  return {
    "@type": "ItemList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      url: absoluteUrl(item.path),
    })),
  };
}

export function projectSchema(input: {
  name: string;
  description: string;
  path: string;
  technologies: string[];
  statusLabel: string;
  image?: string;
}): JsonLd {
  const url = absoluteUrl(input.path);
  return {
    "@type": "CreativeWork",
    "@id": `${url}#project`,
    name: input.name,
    description: input.description,
    url,
    image: input.image || undefined,
    keywords: input.technologies.join(", "),
    creativeWorkStatus: input.statusLabel,
    creator: { "@id": ORGANIZATION_ID },
    inLanguage: siteConfig.locale,
  };
}
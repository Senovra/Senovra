import type { Metadata } from "next";
import { AboutSections } from "@/components/sections/about/AboutSections";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/ui/PageHero";
import { siteConfig } from "@/config/site";
import { aboutHero } from "@/content/about";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema, graph, webPageSchema } from "@/lib/structured-data";

const title = "About Senovra";
const description = `Senovra is a web development and software company in Colombo, Sri Lanka, founded in ${siteConfig.foundingYear}. Learn who we are, how we work and the principles behind our projects.`;

export const metadata: Metadata = buildMetadata({ title, description, path: "/about/" });

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={graph(
          webPageSchema({ name: title, description, path: "/about/", type: "AboutPage" }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "About", path: "/about/" },
          ]),
        )}
      />
      <PageHero label={aboutHero.label} title={aboutHero.title} intro={aboutHero.intro} />
      <AboutSections />
    </>
  );
}
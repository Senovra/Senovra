import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { Approach } from "@/components/sections/home/Approach";
import { Hero } from "@/components/sections/home/Hero";
import { HomeFaq } from "@/components/sections/home/HomeFaq";
import { Intro } from "@/components/sections/home/Intro";
import { Process } from "@/components/sections/home/Process";
import { SelectedWork } from "@/components/sections/home/SelectedWork";
import { ServicesIndex } from "@/components/sections/home/ServicesIndex";
import { Story } from "@/components/sections/home/Story";
import { siteConfig } from "@/config/site";
import { featuredProjects, projectHref } from "@/content/projects";
import { buildMetadata } from "@/lib/seo";
import { graph, itemListSchema, webPageSchema } from "@/lib/structured-data";

export const metadata: Metadata = buildMetadata({
  title: siteConfig.homeTitle,
  description: siteConfig.description,
  path: "/",
  keywords: [...siteConfig.keywords],
});

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={graph(
          webPageSchema({ name: siteConfig.homeTitle, description: siteConfig.description, path: "/" }),
          itemListSchema(featuredProjects.map((project) => ({ name: project.name, path: projectHref(project) }))),
        )}
      />
      <Hero />
      <Intro />
      <SelectedWork />
      <ServicesIndex />
      <Approach />
      <Process />
      <Story />
      <HomeFaq />
    </>
  );
}
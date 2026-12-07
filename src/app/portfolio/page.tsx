import type { Metadata } from "next";
import { OtherWork } from "@/components/sections/portfolio/OtherWork";
import { ProjectList } from "@/components/sections/portfolio/ProjectList";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/ui/PageHero";
import { workContent } from "@/content/home";
import { featuredProjects, projectHref } from "@/content/projects";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema, graph, itemListSchema, webPageSchema } from "@/lib/structured-data";

const title = "Work";
const description =
  "Selected projects by Senovra: Vinds Tea International, GIARA Investments, Duty Free Store and Offscript, plus further delivered platforms.";

export const metadata: Metadata = buildMetadata({ title, description, path: "/portfolio/" });

export default function PortfolioPage() {
  return (
    <>
      <JsonLd
        data={graph(
          webPageSchema({ name: title, description, path: "/portfolio/", type: "CollectionPage" }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Work", path: "/portfolio/" },
          ]),
          itemListSchema(featuredProjects.map((project) => ({ name: project.name, path: projectHref(project) }))),
        )}
      />
      <PageHero label="Portfolio" title="Selected *work.*" intro={workContent.intro} />
      <ProjectList />
      <OtherWork />
    </>
  );
}
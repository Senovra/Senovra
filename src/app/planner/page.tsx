import type { Metadata } from "next";
import { ProjectPlanner } from "@/components/sections/planner/ProjectPlanner";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema, graph, webPageSchema } from "@/lib/structured-data";

const path = "/planner/";
const title = "Project Planner";
const description =
  "Answer a few quick questions about your website or software project and send Senovra a clear, structured enquiry. No prices and no commitment.";

export const metadata: Metadata = buildMetadata({ title, description, path });

export default function PlannerPage() {
  return (
    <>
      <JsonLd
        data={graph(
          webPageSchema({ name: title, description, path }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Project Planner", path },
          ]),
        )}
      />

      <PageHero
        label="Project planner"
        title={"Tell us what you need,\n*step by step.*"}
        intro="A few quick questions turn your idea into a clear enquiry. Nothing here is a quotation or a commitment, and no prices are shown."
      />

      <section aria-label="Project planner" className="py-16 sm:py-24">
        <Container>
          <ProjectPlanner />
        </Container>
      </section>
    </>
  );
}
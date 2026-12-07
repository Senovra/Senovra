import type { Metadata } from "next";
import { LegalView } from "@/components/sections/legal/LegalDocument";
import { JsonLd } from "@/components/seo/JsonLd";
import { termsAndConditions } from "@/content/legal";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema, graph, webPageSchema } from "@/lib/structured-data";

const path = "/terms/";

export const metadata: Metadata = buildMetadata({
  title: termsAndConditions.title,
  description: termsAndConditions.description,
  path,
});

export default function TermsPage() {
  return (
    <>
      <JsonLd
        data={graph(
          webPageSchema({ name: termsAndConditions.title, description: termsAndConditions.description, path }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: termsAndConditions.title, path },
          ]),
        )}
      />
      <LegalView doc={termsAndConditions} />
    </>
  );
}
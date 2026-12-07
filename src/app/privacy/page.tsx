import type { Metadata } from "next";
import { LegalView } from "@/components/sections/legal/LegalDocument";
import { JsonLd } from "@/components/seo/JsonLd";
import { privacyPolicy } from "@/content/legal";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema, graph, webPageSchema } from "@/lib/structured-data";

const path = "/privacy/";

export const metadata: Metadata = buildMetadata({
  title: privacyPolicy.title,
  description: privacyPolicy.description,
  path,
});

export default function PrivacyPage() {
  return (
    <>
      <JsonLd
        data={graph(
          webPageSchema({ name: privacyPolicy.title, description: privacyPolicy.description, path }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: privacyPolicy.title, path },
          ]),
        )}
      />
      <LegalView doc={privacyPolicy} />
    </>
  );
}
import type { Metadata } from "next";
import { ServiceChapters } from "@/components/sections/services/ServiceChapters";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
import { FaqList } from "@/components/ui/FaqList";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { servicesFaqs } from "@/content/faqs";
import { services } from "@/content/services";
import { buildMetadata } from "@/lib/seo";
import {
  ORGANIZATION_ID,
  breadcrumbSchema,
  faqSchema,
  graph,
  itemListSchema,
  webPageSchema,
} from "@/lib/structured-data";
import { absoluteUrl } from "@/lib/utils";

const title = "Services";
const description =
  "Website development, web applications, UI/UX design, e-commerce, custom software and website maintenance, delivered by Senovra in Colombo, Sri Lanka.";

export const metadata: Metadata = buildMetadata({ title, description, path: "/services/" });

export default function ServicesPage() {
  const serviceNodes = services.map((service) => {
    const isMaintenance = service.slug === "website-maintenance";
    const url = isMaintenance
      ? absoluteUrl("/services/website-maintenance/")
      : `${absoluteUrl("/services/")}#${service.slug}`;
    return {
      "@type": "Service",
      "@id": isMaintenance ? `${url}#service` : url,
      name: service.name,
      serviceType: service.name,
      description: service.answer,
      url,
      provider: { "@id": ORGANIZATION_ID },
    };
  });

  return (
    <>
      <JsonLd
        data={graph(
          webPageSchema({ name: title, description, path: "/services/", type: "CollectionPage" }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services/" },
          ]),
          itemListSchema(
            services.map((service) => ({ name: service.name, path: service.href.split("#")[0] })),
          ),
          ...serviceNodes,
          faqSchema(servicesFaqs),
        )}
      />

      <PageHero
        label="Services"
        title={"Six disciplines,\none *standard.*"}
        intro="Websites, web applications, design, e-commerce, custom software, and the maintenance that keeps them running."
      />
      <ServiceChapters />

      <section aria-label="Frequently asked questions" className="py-24 sm:py-36">
        <Container className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeader index="07" label="Questions" title="Quick *answers.*" />
          </div>
          <div className="lg:col-span-7">
            <FaqList faqs={servicesFaqs} />
          </div>
        </Container>
      </section>
    </>
  );
}
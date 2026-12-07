import type { Metadata } from "next";
import { MaintenanceDetail } from "@/components/sections/services/MaintenanceDetail";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
import { FaqList } from "@/components/ui/FaqList";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { maintenanceFaqs } from "@/content/faqs";
import { getService } from "@/content/services";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema, faqSchema, graph, serviceSchema, webPageSchema } from "@/lib/structured-data";

const service = getService("website-maintenance");
const path = "/services/website-maintenance/";
const title = "Website Maintenance & Support";
const description =
  "Senovra maintains websites after launch: updates, security updates, bug fixing, performance improvements and ongoing technical support.";

export const metadata: Metadata = buildMetadata({ title, description, path });

export default function WebsiteMaintenancePage() {
  return (
    <>
      <JsonLd
        data={graph(
          webPageSchema({ name: title, description, path }),
          serviceSchema({ name: service.name, description: service.answer, path }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services/" },
            { name: "Website Maintenance & Support", path },
          ]),
          faqSchema(maintenanceFaqs),
        )}
      />

      <PageHero label="Service 06" title={"Websites that stay\n*in good shape.*"} intro={service.answer} />
      <MaintenanceDetail />

      <section aria-label="Frequently asked questions" className="border-t border-line py-24 sm:py-36">
        <Container className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeader index="03" label="Questions" title="Quick *answers.*" />
          </div>
          <div className="lg:col-span-7">
            <FaqList faqs={maintenanceFaqs} />
          </div>
        </Container>
      </section>
    </>
  );
}
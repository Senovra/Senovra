import type { Metadata } from "next";
import { DevelopmentPricing } from "@/components/sections/pricing/DevelopmentPricing";
import { PricingComparison } from "@/components/sections/pricing/PricingComparison";
import { PricingInfo } from "@/components/sections/pricing/PricingInfo";
import { PricingNav } from "@/components/sections/pricing/PricingNav";
import { PricingPlans } from "@/components/sections/pricing/PricingPlans";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
import { FaqList } from "@/components/ui/FaqList";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { plans, pricingFaqs } from "@/content/pricing";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema, faqSchema, graph, maintenancePlansSchema, webPageSchema } from "@/lib/structured-data";

const path = "/pricing/";
const title = "Pricing & Website Maintenance Plans";
const description =
  "Senovra website maintenance plans from USD 25 per month, plus individually quoted pricing for custom websites, web applications and software.";

export const metadata: Metadata = buildMetadata({ title, description, path });

export default function PricingPage() {
  return (
    <>
      <JsonLd
        data={graph(
          webPageSchema({ name: title, description, path }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Pricing", path },
          ]),
          maintenancePlansSchema(plans, path),
          faqSchema(pricingFaqs),
        )}
      />

      <PageHero
        label="Pricing"
        title={"Custom builds, quoted.\n*Maintenance, simple.*"}
        intro="New websites and software are scoped and priced individually. Keeping a website in good shape has simple monthly plans with transparent starting prices."
      />

      <PricingNav />
      <DevelopmentPricing />
      <PricingPlans />
      <PricingComparison />
      <PricingInfo />

      <section id="faq" aria-label="Pricing questions" className="scroll-mt-28 border-t border-line py-24 sm:py-32">
        <Container className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeader
              index="08"
              label="Questions"
              title="Pricing, *answered.*"
              intro="Straight answers about quotations, plans, hours and what’s included."
            />
          </div>
          <div className="lg:col-span-7">
            <FaqList faqs={pricingFaqs} />
          </div>
        </Container>
      </section>
    </>
  );
}
import type { Metadata } from "next";
import { ContactSection } from "@/components/sections/contact/ContactSection";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
import { FaqList } from "@/components/ui/FaqList";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { siteConfig } from "@/config/site";
import { contactFaqs } from "@/content/faqs";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema, faqSchema, graph, webPageSchema } from "@/lib/structured-data";

const title = "Contact";
const description = `Start a project with Senovra. Email ${siteConfig.email}, call ${siteConfig.phone} or send a message through the contact form.`;

export const metadata: Metadata = buildMetadata({ title, description, path: "/contact/" });

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={graph(
          webPageSchema({ name: title, description, path: "/contact/", type: "ContactPage" }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Contact", path: "/contact/" },
          ]),
          faqSchema(contactFaqs),
        )}
      />

      <PageHero
        label="Contact"
        title={"Let’s build something\n*properly.*"}
        intro="Tell us what you want to build or look after. We’ll reply to discuss the next step."
      />
      <ContactSection />

      <section aria-label="Frequently asked questions" className="border-t border-line py-24 sm:py-32">
        <Container className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeader index="02" label="Questions" title="Before you *write.*" />
          </div>
          <div className="lg:col-span-7">
            <FaqList faqs={contactFaqs} />
          </div>
        </Container>
      </section>
    </>
  );
}
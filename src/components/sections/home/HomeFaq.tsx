import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
import { FaqList } from "@/components/ui/FaqList";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { homeFaqs } from "@/content/faqs";
import { faqContent } from "@/content/home";
import { faqSchema, graph } from "@/lib/structured-data";

export function HomeFaq() {
  return (
    <section aria-label="Frequently asked questions" className="relative border-t border-line py-24 sm:py-36">
      <JsonLd data={graph(faqSchema(homeFaqs))} />
      <Container className="grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeader
            index={faqContent.index}
            label={faqContent.label}
            title={faqContent.title}
            intro={faqContent.intro}
          />
        </div>
        <div className="lg:col-span-7">
          <FaqList faqs={homeFaqs} />
        </div>
      </Container>
    </section>
  );
}
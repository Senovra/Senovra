import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import type { LegalDocument } from "@/content/legal";

/** Shared layout for the Privacy Policy and Terms & Conditions. */
export function LegalView({ doc }: { doc: LegalDocument }) {
  return (
    <>
      <PageHero label="Legal" title={doc.title} intro={doc.intro} />
      <section aria-label={doc.title} className="py-16 sm:py-24">
        <Container className="grid gap-10 lg:grid-cols-12">
          <p className="meta lg:col-span-3">Last updated {doc.updated}</p>
          <div className="space-y-12 lg:col-span-8">
            {doc.sections.map((section, index) => (
              <Reveal key={section.title}>
                <section aria-label={section.title} className="border-t border-line pt-8">
                  <h2 className="display-sm">
                    <span className="meta mr-4 align-middle">{String(index + 1).padStart(2, "0")}</span>
                    {section.title}
                  </h2>
                  <div className="mt-5 max-w-2xl space-y-4">
                    {section.paragraphs.map((paragraph) => (
                      <p key={paragraph} className="text-lg text-paper/80">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </section>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
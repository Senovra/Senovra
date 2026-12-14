import { Container } from "@/components/ui/Container";
import { CopyEmail } from "@/components/ui/CopyEmail";
import { Glass } from "@/components/ui/Glass";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { siteConfig } from "@/config/site";
import type { LegalDocument } from "@/content/legal";
import { pad2 } from "@/lib/utils";

const LEGAL_NOTE = "Privacy requests and questions about these terms.";

const slugify = (value: string): string =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

function CalendarIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-[1.15rem]"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  );
}

/** Shared layout for the Privacy Policy and Terms & Conditions. */
export function LegalView({ doc }: { doc: LegalDocument }) {
  return (
    <>
      <PageHero label="Legal" title={doc.title} intro={doc.intro} />

      <section aria-label={doc.title} className="py-16 sm:py-24">
        <Container className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <aside aria-label="Document details" className="space-y-4 lg:sticky lg:top-32 lg:col-span-4 lg:self-start">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              <Reveal>
                <Glass className="flex items-center gap-4 rounded-2xl p-5">
                  <span className="glass inline-flex size-11 shrink-0 items-center justify-center rounded-full text-accent">
                    <CalendarIcon />
                  </span>
                  <div>
                    <p className="meta">Last updated</p>
                    <p className="display-sm mt-1">{doc.updated}</p>
                  </div>
                </Glass>
              </Reveal>

              <Reveal delay={0.08}>
                <CopyEmail email={siteConfig.legalEmail} label="Legal matters" note={LEGAL_NOTE} />
              </Reveal>
            </div>

            <Reveal delay={0.16} className="hidden lg:block">
              <Glass lift={false} className="rounded-2xl p-5">
                <nav aria-label="On this page">
                  <p className="meta">On this page</p>
                  <ol className="mt-4 space-y-1">
                    {doc.sections.map((section, index) => (
                      <li key={section.title}>
                        <a
                          href={`#legal-${slugify(section.title)}`}
                          className="flex items-baseline gap-3 rounded-lg px-2 py-1.5 text-sm text-paper/70 transition-colors duration-300 hover:bg-white/[0.06] hover:text-paper"
                        >
                          <span className="meta w-5 shrink-0">{pad2(index + 1)}</span>
                          {section.title}
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
              </Glass>
            </Reveal>
          </aside>

          <div className="space-y-12 lg:col-span-8">
            {doc.sections.map((section, index) => (
              <Reveal key={section.title}>
                <section
                  id={`legal-${slugify(section.title)}`}
                  aria-label={section.title}
                  className="scroll-mt-28 border-t border-line pt-8"
                >
                  <h2 className="display-sm">
                    <span className="meta mr-4 align-middle">{pad2(index + 1)}</span>
                    {section.title}
                  </h2>
                  <div className="mt-5 max-w-2xl space-y-4">
                    {section.paragraphs.map((paragraph) => (
                      <p key={paragraph} className="text-lg text-paper/80">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                  {section.showLegalContact && (
                    <CopyEmail
                      className="mt-6 max-w-md"
                      email={siteConfig.legalEmail}
                      label="Legal enquiries"
                      note={LEGAL_NOTE}
                    />
                  )}
                </section>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
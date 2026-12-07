import { ArrowIcon } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Glass } from "@/components/ui/Glass";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TransitionLink } from "@/components/ui/TransitionLink";
import {
  DEVELOPMENT_DISCLAIMER,
  beforeWeQuote,
  quotationFactors,
} from "@/content/development-categories";
import { getPublicDevelopmentPricing } from "@/content/development-pricing";

/**
 * Website & software development pricing. Server-rendered: only display-ready,
 * approved data reaches the page. Categories without an approved, published
 * price show an enquiry-only design.
 */
export function DevelopmentPricing() {
  const categories = getPublicDevelopmentPricing();

  return (
    <section
      id="development"
      aria-label="Website and software development pricing"
      className="scroll-mt-28 py-16 sm:py-24"
    >
      <Container>
        <SectionHeader
          index="01"
          label="Development"
          title="Website & software *development.*"
          intro="Every project is different, so development is scoped and quoted individually. Here is how it works, and what to expect before any commitment."
        />

        <ul className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {categories.map((category, index) => (
            <li key={category.id}>
              <Reveal delay={(index % 3) * 0.07} className="h-full">
                <Glass tone={category.tone} className="flex h-full flex-col rounded-3xl p-7 sm:p-8">
                  <p className="meta">0{index + 1}</p>
                  <h3 className="display-sm mt-3">{category.name}</h3>
                  <p className="mt-3 text-paper/70">{category.description}</p>

                  <div className="mt-6 flex-1 border-t border-line pt-6">
                    {category.price ? (
                      <>
                        <p className="meta">{category.price.label}</p>
                        <p className="display-md text-gradient mt-2 w-fit">{category.price.text}</p>
                        <p className="mt-3 text-sm text-paper/65">
                          <span className="text-paper/85">This price applies only to: </span>
                          {category.price.scopeNote}
                        </p>
                      </>
                    ) : (
                      <>
                        <p className="meta">Pricing</p>
                        <p className="mt-2 text-lg font-medium tracking-tight">
                          Quoted after a requirements assessment
                        </p>
                        <p className="mt-2 text-sm text-paper/65">
                          Tell us what you need and we’ll come back with a formal quotation for your approval.
                        </p>
                      </>
                    )}
                  </div>

                  <TransitionLink
                    href={category.href}
                    label="Contact"
                    className="link-underline mt-6 inline-flex w-fit items-center gap-2 font-mono text-[0.7rem] uppercase tracking-[0.14em] text-accent"
                  >
                    Discuss this project
                    <ArrowIcon />
                  </TransitionLink>
                </Glass>
              </Reveal>
            </li>
          ))}
        </ul>

        <div className="mt-6 grid gap-5 lg:grid-cols-2">
          <Reveal>
            <Glass className="h-full rounded-3xl p-7 sm:p-8">
              <p className="meta text-accent">Before we quote</p>
              <ul className="mt-5 space-y-4">
                {beforeWeQuote.map((item) => (
                  <li key={item} className="flex gap-3 text-sm text-paper/80">
                    <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </Glass>
          </Reveal>

          <Reveal delay={0.08}>
            <Glass className="h-full rounded-3xl p-7 sm:p-8">
              <p className="meta text-accent">What shapes a quotation</p>
              <p className="mt-5 text-sm text-paper/80">
                Actual project costs depend on confirmed requirements and project-specific factors, including:
              </p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {quotationFactors.map((factor) => (
                  <li key={factor} className="rounded-full border border-line-strong bg-white/5 px-3.5 py-1.5 text-xs text-paper/85">
                    {factor}
                  </li>
                ))}
              </ul>
            </Glass>
          </Reveal>
        </div>

        <p className="mt-8 max-w-4xl border-l border-line-strong pl-5 text-sm leading-relaxed text-paper/60">
          {DEVELOPMENT_DISCLAIMER}
        </p>
      </Container>
    </section>
  );
}
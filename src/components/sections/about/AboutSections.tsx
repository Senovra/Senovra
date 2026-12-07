import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { MetaLabel } from "@/components/ui/MetaLabel";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { aboutSections, atAGlance, commitments, principles } from "@/content/about";
import { pad2 } from "@/lib/utils";

export function AboutSections() {
  return (
    <>
      <section aria-label="Senovra at a glance" className="border-b border-line">
        <Container>
          <dl className="grid grid-cols-2 lg:grid-cols-4">
            {atAGlance.map((item) => (
              <div key={item.label} className="border-line py-8 pr-6 sm:py-10 [&:nth-child(n+2)]:pl-0 lg:[&:not(:first-child)]:border-l lg:[&:not(:first-child)]:pl-8">
                <dt className="meta">{item.label}</dt>
                <dd className="mt-3 font-display text-2xl leading-tight">{item.value}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {aboutSections.map((section) => (
        <section key={section.index} aria-label={section.label} className="border-b border-line py-20 sm:py-28">
          <Container className="grid gap-10 lg:grid-cols-12">
            <Reveal variant="fade" className="lg:col-span-3">
              <div className="lg:sticky lg:top-32">
                <MetaLabel>
                  {section.index} / {section.label}
                </MetaLabel>
              </div>
            </Reveal>
            <div className="lg:col-span-9">
              <SplitHeading as="h2" className="display-md max-w-4xl" text={section.title} />
              <div className="mt-8 max-w-2xl space-y-5">
                {section.paragraphs.map((paragraph, index) => (
                  <Reveal key={paragraph} delay={0.1 + index * 0.08}>
                    <p className="lead">{paragraph}</p>
                  </Reveal>
                ))}
              </div>
            </div>
          </Container>
        </section>
      ))}

      <section aria-label="Development principles" className="bg-ink-2 py-24 sm:py-36">
        <Container className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <SectionHeader
                index="07"
                label="Development principles"
                title="Five principles, applied *everywhere.*"
                intro="The standards behind every line of code and every layout."
              />
            </div>
          </div>
          <ol className="border-b border-line lg:col-span-7">
            {principles.map((principle, index) => (
              <li key={principle.index} className="border-t border-line py-8 sm:py-10">
                <Reveal delay={index * 0.04} className="grid gap-4 sm:grid-cols-[5rem_1fr]">
                  <span className="font-display text-5xl leading-none text-accent">{principle.index}</span>
                  <div>
                    <h3 className="display-sm">{principle.title}</h3>
                    <p className="mt-3 max-w-xl text-paper/70">{principle.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section aria-label="Our commitment to clients" className="py-24 sm:py-36">
        <Container className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeader index="08" label="Our commitment" title="What clients can *expect.*" />
            <Reveal delay={0.2} className="mt-10">
              <Button href="/contact/" label="Contact">
                Start a conversation
              </Button>
            </Reveal>
          </div>
          <ul className="border-t border-line lg:col-span-7">
            {commitments.map((commitment, index) => (
              <li key={commitment} className="flex gap-5 border-b border-line py-6">
                <span className="meta pt-1.5">{pad2(index + 1)}</span>
                <Reveal delay={index * 0.05}>
                  <p className="lead">{commitment}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}
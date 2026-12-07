import { Container } from "@/components/ui/Container";
import { Glass } from "@/components/ui/Glass";
import { MetaLabel } from "@/components/ui/MetaLabel";
import { Reveal } from "@/components/ui/Reveal";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { introContent } from "@/content/home";

export function Intro() {
  return (
    <section aria-label="About Senovra" className="relative py-24 sm:py-32">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal variant="fade" className="lg:col-span-3">
            <MetaLabel>
              {introContent.index} / {introContent.label}
            </MetaLabel>
          </Reveal>

          <div className="lg:col-span-9">
            <SplitHeading as="h2" className="display-md max-w-4xl" text={introContent.statement} />

            <div className="mt-10 max-w-2xl space-y-5">
              {introContent.paragraphs.map((paragraph, index) => (
                <Reveal key={paragraph} delay={0.1 + index * 0.08}>
                  <p className="lead">{paragraph}</p>
                </Reveal>
              ))}
            </div>

            <dl className="mt-14 grid gap-4 sm:grid-cols-3">
              {introContent.points.map((point, index) => (
                <Reveal key={point.label} delay={index * 0.1}>
                  <Glass className="h-full rounded-2xl p-6">
                    <dt className="meta text-accent">{point.label}</dt>
                    <dd className="mt-3 text-paper/80">{point.text}</dd>
                  </Glass>
                </Reveal>
              ))}
            </dl>
          </div>
        </div>
      </Container>
    </section>
  );
}
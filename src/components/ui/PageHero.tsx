import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { MetaLabel } from "@/components/ui/MetaLabel";
import { Reveal } from "@/components/ui/Reveal";
import { SplitHeading } from "@/components/ui/SplitHeading";

interface PageHeroProps {
  label: string;
  /** Supports "\n" and *accent* markers. */
  title: string;
  intro?: string;
  /** Extra content under the intro, e.g. status badges or buttons. */
  children?: ReactNode;
}

/** Opener for inner pages. Animates once the loader has lifted. */
export function PageHero({ label, title, intro, children }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-line pb-16 pt-[calc(var(--header-h)+5rem)] sm:pb-24 sm:pt-[calc(var(--header-h)+8rem)]">
      <div aria-hidden="true" className="guides pointer-events-none absolute inset-0 opacity-40" />
      <Container className="relative">
        <Reveal variant="fade" immediate>
          <MetaLabel dot>{label}</MetaLabel>
        </Reveal>
        <SplitHeading as="h1" immediate className="display-lg mt-8 max-w-6xl" text={title} />
        {intro && (
          <Reveal immediate delay={0.3} className="lead mt-8 max-w-2xl">
            <p>{intro}</p>
          </Reveal>
        )}
        {children && (
          <Reveal immediate delay={0.45} className="mt-10">
            {children}
          </Reveal>
        )}
      </Container>
    </section>
  );
}
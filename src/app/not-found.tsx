import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { MetaLabel } from "@/components/ui/MetaLabel";
import { Reveal } from "@/components/ui/Reveal";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Page not found",
  description: "The page you were looking for doesn’t exist or has moved.",
  path: "/404/",
  noIndex: true,
});

export default function NotFound() {
  return (
    <section className="relative flex min-h-svh items-center overflow-hidden pb-24 pt-[calc(var(--header-h)+4rem)]">
      <div aria-hidden="true" className="guides pointer-events-none absolute inset-0 opacity-40" />
      <Container className="relative">
        <Reveal variant="fade" immediate>
          <MetaLabel dot>Error 404</MetaLabel>
        </Reveal>
        <SplitHeading
          as="h1"
          immediate
          className="display-lg mt-8 max-w-5xl"
          text={"This page has *moved,*\nor never existed."}
        />
        <Reveal immediate delay={0.3} className="lead mt-8 max-w-xl">
          <p>The address may have been mistyped, or the page may have been removed. Let’s get you back on track.</p>
        </Reveal>
        <Reveal immediate delay={0.45} className="mt-10 flex flex-wrap gap-4">
          <Button href="/" label="Home">
            Back to home
          </Button>
          <Button href="/portfolio/" label="Work" variant="ghost">
            View our work
          </Button>
        </Reveal>
      </Container>
    </section>
  );
}
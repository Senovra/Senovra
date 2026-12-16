import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { MetaLabel } from "@/components/ui/MetaLabel";
import { Reveal } from "@/components/ui/Reveal";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { services } from "@/content/services";

/** Each service is a full chapter with a sticky title and its detail alongside. */
export function ServiceChapters() {
  return (
    <div>
      {services.map((service) => (
        <section
          key={service.slug}
          id={service.slug}
          aria-label={service.name}
          className="scroll-mt-24 border-b border-line py-20 sm:py-28"
        >
          <Container className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-32">
                <span className="icon-host glass mb-6 inline-flex size-14 items-center justify-center rounded-2xl text-accent">
                  <ServiceIcon slug={service.slug} className="size-7" />
                </span>
                <Reveal variant="fade">
                  <MetaLabel>{service.index} / Service</MetaLabel>
                </Reveal>
                <SplitHeading as="h2" className="display-md mt-6" text={service.name} />
                <Reveal delay={0.1} className="lead mt-6 max-w-md">
                  <p>{service.answer}</p>
                </Reveal>
              </div>
            </div>

            <div className="lg:col-span-7">
              <Reveal>
                <p className="max-w-2xl text-lg text-paper/80">{service.description}</p>
              </Reveal>

              <Reveal delay={0.1}>
                <h3 className="meta mt-12">What it covers</h3>
                <ul className="mt-4 grid border-t border-line sm:grid-cols-2 sm:gap-x-10">
                  {service.capabilities.map((capability) => (
                    <li key={capability} className="flex items-center gap-3 border-b border-line py-4">
                      <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-accent" />
                      {capability}
                    </li>
                  ))}
                </ul>
              </Reveal>

              <Reveal delay={0.15}>
                <h3 className="meta mt-10">Technologies</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {service.technologies.map((technology) => (
                    <li
                      key={technology}
                      className="rounded-full border border-line-strong px-3.5 py-1.5 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-mute"
                    >
                      {technology}
                    </li>
                  ))}
                </ul>
              </Reveal>

              {service.slug === "website-maintenance" && (
                <Reveal delay={0.2} className="mt-10">
                  <Button href="/services/website-maintenance/" label="Maintenance">
                    Explore maintenance & support
                  </Button>
                </Reveal>
              )}
            </div>
          </Container>
        </section>
      ))}
    </div>
  );
}
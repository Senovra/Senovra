import { ArrowIcon } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Glass } from "@/components/ui/Glass";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { servicesContent } from "@/content/home";
import { services } from "@/content/services";

/** Services as an interactive index. Hovering a row lights it up, draws its icon and reveals what it covers. */
export function ServicesIndex() {
  return (
    <section aria-label="Services" className="relative border-t border-line py-24 sm:py-32">
      <Container>
        <SectionHeader
          index={servicesContent.index}
          label={servicesContent.label}
          title={servicesContent.title}
          intro={servicesContent.intro}
        />

        <ul className="dim-group mt-14 space-y-3">
          {services.map((service) => (
            <li key={service.slug} className="group/row dim-item [--dim-radius:1rem]">
              <Glass className="rounded-2xl">
                <TransitionLink
                  href={service.href}
                  label={service.name}
                  data-cursor="Explore"
                  className="icon-host grid gap-4 px-5 py-6 sm:px-8 lg:grid-cols-12 lg:items-center lg:gap-8 lg:py-8"
                >
                  <span className="meta lg:col-span-1">{service.index}</span>
                  <div className="flex items-center gap-4 lg:col-span-5">
                    <span className="glass inline-flex size-12 shrink-0 items-center justify-center rounded-2xl text-accent">
                      <ServiceIcon slug={service.slug} className="size-6" />
                    </span>
                    <h3 className="display-md">{service.name}</h3>
                  </div>
                  <div className="lg:col-span-5">
                    <p className="text-paper/70">{service.short}</p>
                    <div className="grid grid-rows-[1fr] transition-[grid-template-rows,opacity] duration-700 ease-[var(--ease-expo)] lg:grid-rows-[0fr] lg:opacity-0 lg:group-focus-within/row:grid-rows-[1fr] lg:group-focus-within/row:opacity-100 lg:group-hover/row:grid-rows-[1fr] lg:group-hover/row:opacity-100">
                      <div className="min-h-0 overflow-hidden">
                        <ul className="flex flex-wrap gap-x-5 gap-y-2 pt-4">
                          {service.capabilities.map((capability) => (
                            <li key={capability} className="meta">
                              {capability}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                  <span
                    aria-hidden="true"
                    className="hidden items-center justify-end text-mute transition-all duration-700 ease-[var(--ease-expo)] group-hover/row:translate-x-1 group-hover/row:text-accent lg:col-span-1 lg:flex"
                  >
                    <ArrowIcon />
                  </span>
                </TransitionLink>
              </Glass>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
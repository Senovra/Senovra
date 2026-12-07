import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Glass, type Tone } from "@/components/ui/Glass";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { siteConfig } from "@/config/site";
import {
  allowanceNotes,
  billingNotes,
  customDevelopment,
  enquiryHref,
  extraServices,
  notIncluded,
} from "@/content/pricing";

const TONE_CYCLE: Tone[] = ["teal", "gold", "violet", "rose", "sky"];

function Cross() {
  return (
    <svg
      viewBox="0 0 16 16"
      className="mt-1 size-3.5 shrink-0 text-mute"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      aria-hidden="true"
    >
      <path d="M4 4l8 8M12 4l-8 8" />
    </svg>
  );
}

/** Additional services, billing information, exclusions, a custom quote and the closing call to action. */
export function PricingInfo() {
  return (
    <>
      <section id="add-ons" aria-label="Additional services" className="scroll-mt-28 border-t border-line py-24 sm:py-32">
        <Container>
          <SectionHeader
            index="04"
            label="Additional services"
            title="When you need *more than maintenance.*"
            intro="These can be requested outside the monthly packages. Each one is separately quoted, with no fixed prices."
          />
          <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {extraServices.map((service, index) => (
              <li key={service.id}>
                <Reveal delay={(index % 4) * 0.06} className="h-full">
                  <Glass tone={TONE_CYCLE[index % TONE_CYCLE.length]} className="flex h-full flex-col rounded-2xl p-6">
                    <p className="meta w-fit rounded-full border border-line-strong px-3 py-1">Separately quoted</p>
                    <h3 className="display-sm mt-5">{service.name}</h3>
                    <p className="mt-3 flex-1 text-sm text-paper/65">{service.text}</p>
                    <TransitionLink
                      href={enquiryHref(service.id)}
                      label="Contact"
                      className="link-underline mt-6 w-fit font-mono text-[0.7rem] uppercase tracking-[0.14em] text-accent"
                    >
                      Request a quote
                    </TransitionLink>
                  </Glass>
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section id="billing" aria-label="Billing and exclusions" className="scroll-mt-28 border-t border-line py-24 sm:py-32">
        <Container className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionHeader
              index="05"
              label="Billing & pricing"
              title="How maintenance pricing *works.*"
              intro="Clear terms, so there are no surprises."
            />
            <ul className="mt-10 space-y-3">
              {billingNotes.map((note, index) => (
                <li key={note.title}>
                  <Reveal delay={index * 0.04}>
                    <Glass tone={TONE_CYCLE[index % TONE_CYCLE.length]} className="rounded-2xl p-5">
                      <p className="meta text-accent">{note.title}</p>
                      <p className="mt-2 text-paper/80">{note.text}</p>
                    </Glass>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6">
            <SectionHeader
              index="06"
              label="What’s not included"
              title="What the monthly plans *don’t cover.*"
              intro="Maintenance covers care for your website, not the services around it."
            />
            <Reveal delay={0.1} className="mt-10">
              <Glass variant="strong" className="rounded-3xl p-6 sm:p-8">
                <ul className="space-y-3">
                  {notIncluded.map((item) => (
                    <li key={item} className="flex gap-3 text-paper/85">
                      <Cross />
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-7 border-t border-line pt-6">
                  <p className="meta">Good to know</p>
                  <ul className="mt-4 space-y-3">
                    {allowanceNotes.map((note) => (
                      <li key={note} className="text-sm text-paper/70">
                        {note}
                      </li>
                    ))}
                  </ul>
                </div>
              </Glass>
            </Reveal>
          </div>
        </Container>
      </section>

      <section id="custom" aria-label="Custom quotation" className="scroll-mt-28 border-t border-line py-24 sm:py-32">
        <Container>
          <Reveal>
            <Glass variant="strong" outline className="rounded-[2rem]">
              <div
                aria-hidden="true"
                className="hex-lattice-warm pointer-events-none absolute inset-0 opacity-[0.07]"
                style={{
                  WebkitMaskImage: "radial-gradient(ellipse 70% 90% at 90% 0%, #000, transparent 75%)",
                  maskImage: "radial-gradient(ellipse 70% 90% at 90% 0%, #000, transparent 75%)",
                }}
              />
              <div className="relative grid gap-10 p-8 sm:p-12 lg:grid-cols-12 lg:p-16">
                <div className="lg:col-span-7">
                  <p className="meta">07 / Custom quotation</p>
                  <h2 className="display-md mt-5">{customDevelopment.title}</h2>
                  <div className="mt-6 max-w-xl space-y-4">
                    {customDevelopment.paragraphs.map((paragraph) => (
                      <p key={paragraph} className="lead">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                  <div className="mt-9">
                    <Button href={enquiryHref("custom-development")} label="Contact">
                      {customDevelopment.cta}
                    </Button>
                  </div>
                </div>

                <div className="lg:col-span-5 lg:self-center">
                  <p className="meta">Scoped and quoted individually</p>
                  <ul className="mt-5 space-y-3">
                    {customDevelopment.quoted.map((item) => (
                      <li key={item} className="glass rounded-xl px-5 py-4">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Glass>
          </Reveal>
        </Container>
      </section>

      <section aria-label="Custom maintenance enquiry" className="pb-24 sm:pb-32">
        <Container>
          <Reveal>
            <Glass className="flex flex-col gap-8 rounded-3xl p-8 sm:flex-row sm:items-center sm:justify-between sm:p-10">
              <div className="max-w-xl">
                <p className="display-sm">Running a complex platform or marketplace?</p>
                <p className="mt-3 text-paper/70">
                  Custom Maintenance is arranged around your platform and quoted individually. Already a client and need help with a website we built? Email{" "}
                  <a href={`mailto:${siteConfig.supportEmail}`} className="link-underline text-paper">
                    {siteConfig.supportEmail}
                  </a>
                  .
                </p>
              </div>
              <Button href={enquiryHref("custom-maintenance")} label="Contact" className="shrink-0">
                Request a quote
              </Button>
            </Glass>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
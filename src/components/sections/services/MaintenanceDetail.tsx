import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Glass } from "@/components/ui/Glass";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { siteConfig } from "@/config/site";

const coverage = [
  {
    title: "Website updates",
    text: "Content and page changes, new sections and routine edits, made and tested without disturbing the live site.",
  },
  {
    title: "Technical maintenance",
    text: "Dependencies, frameworks and hosting configuration kept current so the site stays stable.",
  },
  {
    title: "Bug fixing",
    text: "Finding and fixing problems, from a layout glitch on one device to broken functionality.",
  },
  {
    title: "Performance improvements",
    text: "Reviewing page weight, images and code, and improving load time wherever it can be gained.",
  },
  {
    title: "Security updates",
    text: "Applying security patches and replacing vulnerable components.",
  },
  {
    title: "Ongoing technical support",
    text: "A direct line to the people who built the site, for questions and changes as they come up.",
  },
];

const steps = [
  { title: "Tell us what you need", text: "Describe the change, the problem or the question by email, phone or the contact form." },
  { title: "We review and confirm", text: "We look at the request, confirm what is involved and agree the approach with you." },
  { title: "We make the change", text: "The work is done and tested before it touches the live website." },
  { title: "We confirm it’s live", text: "You hear from us once it is released, and we stay available if anything needs adjusting." },
];

export function MaintenanceDetail() {
  return (
    <>
      <section aria-label="What maintenance covers" className="py-24 sm:py-32">
        <Container>
          <SectionHeader
            index="01"
            label="What’s covered"
            title="Six ways we keep a site *in good shape.*"
            intro="Maintenance is part of how we build, not an afterthought. Here is what it includes."
          />
          <ul className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {coverage.map((item, index) => (
              <li key={item.title}>
                <Reveal delay={(index % 3) * 0.08} className="h-full">
                  <Glass className="h-full rounded-2xl p-6">
                    <p className="meta text-accent">0{index + 1}</p>
                    <h3 className="display-sm mt-3">{item.title}</h3>
                    <p className="mt-3 text-paper/70">{item.text}</p>
                  </Glass>
                </Reveal>
              </li>
            ))}
          </ul>

          <Reveal delay={0.1} className="mt-12 flex flex-wrap items-center gap-4">
            <Button href="/pricing/" label="Pricing">
              View maintenance plans
            </Button>
            <p className="text-sm text-paper/60">Plans start from USD 25 per month.</p>
          </Reveal>
        </Container>
      </section>

      <section aria-label="How support works" className="border-t border-line bg-ink-2 py-24 sm:py-32">
        <Container className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeader
              index="02"
              label="How support works"
              title="Simple, *clear* and in writing."
              intro="We maintain the websites and software we build, including the point-of-sale system we delivered for Duty Free Store."
            />
          </div>
          <ol className="space-y-3 lg:col-span-7">
            {steps.map((step, index) => (
              <li key={step.title}>
                <Reveal delay={index * 0.05}>
                  <Glass className="grid gap-4 rounded-2xl p-6 sm:grid-cols-[4rem_1fr] sm:p-8">
                    <span className="text-gradient w-fit text-4xl font-medium leading-none">0{index + 1}</span>
                    <div>
                      <h3 className="display-sm">{step.title}</h3>
                      <p className="mt-3 max-w-xl text-paper/70">{step.text}</p>
                    </div>
                  </Glass>
                </Reveal>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section aria-label="Request support" className="border-t border-line py-20 sm:py-28">
        <Container>
          <Reveal>
            <Glass className="flex flex-col gap-8 rounded-3xl p-8 sm:flex-row sm:items-center sm:justify-between sm:p-10">
              <div className="max-w-xl">
                <p className="display-sm">Need help with a website we built?</p>
                <p className="mt-3 text-paper/70">
                  Email{" "}
                  <a href={`mailto:${siteConfig.supportEmail}`} className="link-underline text-paper">
                    {siteConfig.supportEmail}
                  </a>
                  . Looking for a new maintenance plan? Write to{" "}
                  <a href={`mailto:${siteConfig.email}`} className="link-underline text-paper">
                    {siteConfig.email}
                  </a>{" "}
                  or see the pricing page.
                </p>
              </div>
              <Button href="/pricing/" label="Pricing" variant="ghost" className="shrink-0">
                See the plans
              </Button>
            </Glass>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
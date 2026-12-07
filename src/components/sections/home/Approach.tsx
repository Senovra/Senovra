import { Container } from "@/components/ui/Container";
import { Glass } from "@/components/ui/Glass";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { principles } from "@/content/about";
import { approachContent } from "@/content/home";

export function Approach() {
  return (
    <section aria-label="Our approach" className="relative border-t border-line bg-ink-2 py-24 sm:py-32">
      <Container className="grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <SectionHeader
              index={approachContent.index}
              label={approachContent.label}
              title={approachContent.title}
              intro={approachContent.intro}
            />
          </div>
        </div>

        <ol className="space-y-3 lg:col-span-7">
          {principles.map((principle, index) => (
            <li key={principle.index}>
              <Reveal delay={index * 0.04}>
                <Glass className="grid gap-4 rounded-2xl p-6 sm:grid-cols-[4.5rem_1fr] sm:p-8">
                  <span className="text-gradient w-fit text-5xl font-medium leading-none tracking-tight">
                    {principle.index}
                  </span>
                  <div>
                    <h3 className="display-sm">{principle.title}</h3>
                    <p className="mt-3 max-w-xl text-paper/70">{principle.text}</p>
                  </div>
                </Glass>
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
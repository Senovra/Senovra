import { ArrowIcon, Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Glass } from "@/components/ui/Glass";
import { MetaLabel } from "@/components/ui/MetaLabel";
import { Reveal } from "@/components/ui/Reveal";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { siteConfig } from "@/config/site";
import { storyContent } from "@/content/home";
import { projectHref, projects } from "@/content/projects";

/** Company story on the left, a glass list of the projects on the right. */
export function Story() {
  return (
    <section aria-label="Our story" className="relative border-t border-line py-24 sm:py-32">
      <Container className="grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <Reveal variant="fade">
            <MetaLabel>
              {storyContent.index} / {storyContent.label}
            </MetaLabel>
          </Reveal>
          <SplitHeading as="h2" className="display-md mt-8" text={storyContent.title} />

          <div className="mt-8 space-y-5">
            {storyContent.paragraphs.map((paragraph, index) => (
              <Reveal key={paragraph} delay={0.1 + index * 0.08}>
                <p className="lead">{paragraph}</p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.2} className="mt-10">
            <Button href="/about/" label="About" variant="ghost">
              {storyContent.cta}
            </Button>
          </Reveal>
        </div>

        <Reveal delay={0.15} className="lg:col-span-5 lg:col-start-8">
          <Glass variant="strong" outline spotlight={false} className="rounded-3xl p-2">
            <p className="meta px-5 pb-3 pt-5">Since {siteConfig.foundingYear}</p>
            <ul>
              {projects.map((project) => (
                <li key={project.slug} className="border-t border-line">
                  <TransitionLink
                    href={projectHref(project)}
                    label={project.name}
                    className="group flex flex-wrap items-center justify-between gap-3 rounded-2xl px-5 py-4 transition-colors duration-300 hover:bg-white/[0.06]"
                  >
                    <div>
                      <p className="text-lg font-medium tracking-tight transition-colors group-hover:text-accent">
                        {project.name}
                      </p>
                      <p className="meta mt-1">{project.category}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <StatusBadge status={project.status} />
                      <ArrowIcon className="text-mute transition-all duration-500 group-hover:translate-x-1 group-hover:text-accent" />
                    </div>
                  </TransitionLink>
                </li>
              ))}
            </ul>
          </Glass>
        </Reveal>
      </Container>
    </section>
  );
}
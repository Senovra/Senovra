import { BrowserFrame } from "@/components/ui/BrowserFrame";
import { Container } from "@/components/ui/Container";
import { Glass } from "@/components/ui/Glass";
import { MediaImage } from "@/components/ui/MediaImage";
import { MetaLabel } from "@/components/ui/MetaLabel";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { getProjectMedia } from "@/config/cloudinary-assets";
import { featuredProjects, projectHref } from "@/content/projects";

/** Project index. On desktop, hovering a row lifts it, enlarges its image and softly dims the others. */
export function ProjectList() {
  return (
    <section aria-label="Projects" className="relative py-16 sm:py-24">
      <Container>
        <ul className="dim-group space-y-4">
          {featuredProjects.map((project) => {
            const media = getProjectMedia(project.slug);
            const note = project.status === "in-development" ? "In development" : "Preview coming soon";

            return (
              <li key={project.slug} className="group/row dim-item [--dim-radius:1.5rem]">
                <Glass className="rounded-3xl">
                  <TransitionLink
                    href={projectHref(project)}
                    label={project.name}
                    data-cursor="View"
                    className="grid grid-cols-1 gap-6 p-6 sm:p-8 lg:grid-cols-12 lg:items-center lg:p-10"
                  >
                    <span className="meta lg:col-span-1">{project.index}</span>

                    <div className="min-w-0 lg:col-span-7">
                      {project.flagship && (
                        <MetaLabel dot className="mb-4">
                          Flagship project
                        </MetaLabel>
                      )}
                      <h2 className="display-lg">{project.name}</h2>
                      <p className="mt-3 text-paper/70">{project.kicker}</p>
                      <div className="mt-5 flex flex-wrap items-center gap-4">
                        <StatusBadge status={project.status} />
                        <span className="meta">{project.category}</span>
                      </div>
                    </div>

                    <div className="min-w-0 lg:col-span-4">
                      <BrowserFrame
                        label={project.name}
                        compact
                        className="transition-transform duration-[900ms] ease-[var(--ease-expo)] lg:group-hover/row:scale-[1.03]"
                      >
                        <MediaImage
                          asset={media.cover}
                          ratio={16 / 10}
                          sizes="(min-width:1024px) 30vw, 100vw"
                          fallbackLabel={project.name}
                          fallbackNote={note}
                        />
                      </BrowserFrame>
                    </div>
                  </TransitionLink>
                </Glass>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
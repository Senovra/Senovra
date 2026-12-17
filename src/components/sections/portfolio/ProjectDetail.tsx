import { BrowserFrame } from "@/components/ui/BrowserFrame";
import { Container } from "@/components/ui/Container";
import { Glass } from "@/components/ui/Glass";
import { MediaImage } from "@/components/ui/MediaImage";
import { MediaVideo } from "@/components/ui/MediaVideo";
import { MetaLabel } from "@/components/ui/MetaLabel";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { STATUS_META, StatusBadge } from "@/components/ui/StatusBadge";
import { getProjectMedia } from "@/config/cloudinary-assets";
import { getService } from "@/content/services";
import { hasAsset } from "@/lib/cloudinary";
import type { Project } from "@/types";

/**
 * Project page. Restricted projects (Offscript) show only the written
 * description and the homepage image. Gallery and video appear only once real
 * assets have been pasted into cloudinary-assets.ts.
 */
export function ProjectDetail({ project }: { project: Project }) {
  const media = getProjectMedia(project.slug);
  const note = project.status === "in-development" ? "In development" : "Preview coming soon";
  const gallery = project.restricted ? [] : media.gallery.filter((item) => hasAsset(item.src));
  const video = !project.restricted && media.video && hasAsset(media.video.src) ? media.video : null;
  const serviceNames = project.services.map((slug) => getService(slug).name).join(", ");

  return (
    <>
      <PageHero
        label={project.flagship ? "Flagship project" : `Project ${project.index}`}
        title={project.name}
        intro={project.kicker}
      >
        <StatusBadge status={project.status} />
      </PageHero>

      <section aria-label="Project preview" className="py-12 sm:py-16">
        <Container>
          <Reveal>
            <BrowserFrame label={project.name}>
              <MediaImage
                asset={media.cover}
                ratio={16 / 9}
                priority
                sizes="(min-width:1600px) 1500px, 100vw"
                fallbackLabel={project.name}
                fallbackNote={note}
              />
            </BrowserFrame>
          </Reveal>
        </Container>
      </section>

      <section aria-label="Project details" className="pb-12">
        <Container>
          <Glass spotlight={false} className="rounded-2xl p-6 sm:p-8">
            <dl className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              <div className="min-w-0">
                <dt className="meta">Status</dt>
                <dd className="mt-2">{STATUS_META[project.status].label}</dd>
              </div>
              <div className="min-w-0">
                <dt className="meta">Category</dt>
                <dd className="mt-2">{project.category}</dd>
              </div>
              {!project.restricted && (
                <div className="min-w-0">
                  <dt className="meta">Services</dt>
                  <dd className="mt-2">{serviceNames}</dd>
                </div>
              )}
              {!project.restricted && project.technologies.length > 0 && (
                <div className="min-w-0">
                  <dt className="meta">Technologies</dt>
                  <dd className="mt-2">{project.technologies.join(", ")}</dd>
                </div>
              )}
            </dl>
          </Glass>
        </Container>
      </section>

      <section aria-label="Project overview" className="py-16 sm:py-24">
        <Container className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <Reveal variant="fade" className="lg:col-span-3">
            <MetaLabel>Overview</MetaLabel>
          </Reveal>
          <div className="min-w-0 space-y-6 lg:col-span-8">
            {project.description.map((paragraph, index) => (
              <Reveal key={paragraph} delay={index * 0.08}>
                <p className={index === 0 ? "display-sm font-normal text-paper/90" : "lead"}>{paragraph}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {project.sections?.map((section) => (
        <section key={section.title} aria-label={section.title} className="border-t border-line py-14 sm:py-20">
          <Container className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <Reveal variant="fade" className="lg:col-span-3">
              <MetaLabel>{section.title}</MetaLabel>
            </Reveal>
            <div className="min-w-0 space-y-5 lg:col-span-8">
              {section.paragraphs.map((paragraph, index) => (
                <Reveal key={paragraph} delay={index * 0.08}>
                  <p className="lead">{paragraph}</p>
                </Reveal>
              ))}
            </div>
          </Container>
        </section>
      ))}

      {!project.restricted && project.scope && project.scope.length > 0 && (
        <section aria-label="What we built" className="border-t border-line py-14 sm:py-20">
          <Container className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <Reveal variant="fade" className="lg:col-span-3">
              <MetaLabel>What we built</MetaLabel>
            </Reveal>
            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-8">
              {project.scope.map((item, index) => (
                <li key={item.title} className="min-w-0">
                  <Reveal delay={index * 0.06} className="h-full">
                    <Glass className="h-full rounded-2xl p-6">
                      <h3 className="display-sm">{item.title}</h3>
                      <p className="mt-3 text-paper/70">{item.text}</p>
                    </Glass>
                  </Reveal>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}

      {(gallery.length > 0 || video) && (
        <section aria-label="Project media" className="border-t border-line py-16 sm:py-24">
          <Container className="space-y-8">
            {video && (
              <Reveal>
                <MediaVideo asset={video} />
              </Reveal>
            )}
            {gallery.length > 0 && (
              <ul className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {gallery.map((item, index) => (
                  <li key={item.src + index} className="min-w-0">
                    <Reveal delay={(index % 2) * 0.08}>
                      <BrowserFrame label={project.name} compact>
                        <MediaImage asset={item} ratio={16 / 10} sizes="(min-width:768px) 50vw, 100vw" />
                      </BrowserFrame>
                    </Reveal>
                  </li>
                ))}
              </ul>
            )}
          </Container>
        </section>
      )}

      {project.restricted && (
        <section aria-label="Client permission" className="pb-16">
          <Container>
            <p className="meta">This project is shown within the limits agreed with the client.</p>
          </Container>
        </section>
      )}
    </>
  );
}
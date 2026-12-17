import { BrowserFrame } from "@/components/ui/BrowserFrame";
import { Container } from "@/components/ui/Container";
import { MediaImage } from "@/components/ui/MediaImage";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { getProjectMedia } from "@/config/cloudinary-assets";
import { otherProjects } from "@/content/projects";

export function OtherWork() {
  return (
    <section aria-label="More delivered work" className="border-t border-line py-24 sm:py-36">
      <Container>
        <SectionHeader
          index="02"
          label="More work"
          title="Also *delivered.*"
          intro="Further platforms designed, built and delivered by Senovra."
        />
        <ul className="mt-16 grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {otherProjects.map((project, index) => (
            <li key={project.slug} className="min-w-0">
              <Reveal delay={(index % 3) * 0.08}>
                <article>
                  <BrowserFrame label={project.name} compact>
                    <MediaImage
                      asset={getProjectMedia(project.slug).cover}
                      ratio={4 / 3}
                      sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
                      fallbackLabel={project.name}
                    />
                  </BrowserFrame>
                  <div className="mt-5 flex items-start justify-between gap-4">
                    <div>
                      <h3 className="display-sm">{project.name}</h3>
                      <p className="mt-1 text-paper/70">{project.kicker}</p>
                    </div>
                    <StatusBadge status={project.status} className="shrink-0" />
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
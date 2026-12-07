import { Container } from "@/components/ui/Container";
import { MetaLabel } from "@/components/ui/MetaLabel";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { nextFeaturedProject, projectHref } from "@/content/projects";
import type { ProjectSlug } from "@/types";

/** Closing band of a project page: the next project, as a large link. */
export function ProjectNext({ slug }: { slug: ProjectSlug }) {
  const next = nextFeaturedProject(slug);

  return (
    <section aria-label="Next project" className="border-t border-line">
      <TransitionLink
        href={projectHref(next)}
        label={next.name}
        data-cursor="Next"
        className="group block py-20 sm:py-28"
      >
        <Container>
          <MetaLabel dot>Next project</MetaLabel>
          <p className="display-lg mt-6 transition-colors duration-500 group-hover:text-accent">{next.name}</p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <StatusBadge status={next.status} />
            <span className="meta">{next.kicker}</span>
          </div>
        </Container>
      </TransitionLink>
    </section>
  );
}
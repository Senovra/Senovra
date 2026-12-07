"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { MediaImage } from "@/components/ui/MediaImage";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { getProjectMedia } from "@/config/cloudinary-assets";
import { workContent } from "@/content/home";
import { featuredProjects, projectHref } from "@/content/projects";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { pad2 } from "@/lib/utils";
import type { Project } from "@/types";

const PANEL_VW = 66;
const GAP_VW = 4;
const EDGE_VW = 8;

function fallbackNoteFor(project: Project): string {
  return project.status === "in-development" ? "In development" : "Preview coming soon";
}

function ProjectPanel({ project, stacked = false }: { project: Project; stacked?: boolean }) {
  const media = getProjectMedia(project.slug);

  return (
    <TransitionLink
      href={projectHref(project)}
      label={project.name}
      data-cursor="View"
      className="group flex h-full flex-col gap-5"
    >
      <div className={stacked ? "" : "min-h-0 flex-1"}>
        <div className="glass gradient-border h-full rounded-3xl p-1.5">
          <div className="h-full overflow-hidden rounded-[1.25rem]">
            <div className="h-full transition-transform duration-[1200ms] ease-[var(--ease-expo)] group-hover:scale-[1.04]">
              <MediaImage
                asset={media.cover}
                sizes={stacked ? "100vw" : "66vw"}
                ratio={stacked ? 16 / 10 : undefined}
                cropRatio={stacked ? 16 / 10 : 1.7}
                className={stacked ? undefined : "h-full"}
                fallbackLabel={project.name}
                fallbackNote={fallbackNoteFor(project)}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-end justify-between gap-4 px-1">
        <div>
          <p className="meta">
            {project.index} / {project.flagship ? "Flagship project" : project.category}
          </p>
          <h3 className="display-sm mt-2">{project.name}</h3>
          <p className="mt-1 text-paper/70">{project.kicker}</p>
        </div>
        <StatusBadge status={project.status} />
      </div>
    </TransitionLink>
  );
}

/** Desktop: the page pins and the projects glide past horizontally as you scroll. */
function HorizontalTrack({ list }: { list: Project[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  const totalVw = EDGE_VW * 2 + list.length * PANEL_VW + (list.length - 1) * GAP_VW;
  const x = useTransform(scrollYProgress, [0, 1], ["0vw", `-${totalVw - 100}vw`]);
  const counter = useTransform(scrollYProgress, (value) =>
    pad2(Math.min(list.length, Math.floor(value * list.length) + 1)),
  );

  return (
    <div ref={ref} className="relative mt-16" style={{ height: `${100 + list.length * 55}svh` }}>
      <div className="sticky top-0 flex h-svh flex-col justify-center gap-6 overflow-hidden pb-8 pt-[calc(var(--header-h)+1rem)]">
        <motion.ul
          style={{ x, paddingInline: `${EDGE_VW}vw`, columnGap: `${GAP_VW}vw` }}
          className="flex h-[66svh] w-max"
        >
          {list.map((project) => (
            <li key={project.slug} className="h-full shrink-0" style={{ width: `${PANEL_VW}vw` }}>
              <ProjectPanel project={project} />
            </li>
          ))}
        </motion.ul>

        <Container className="flex items-center gap-6">
          <span className="meta tabular-nums">
            <motion.span>{counter}</motion.span> / {pad2(list.length)}
          </span>
          <span aria-hidden="true" className="relative block h-px flex-1 bg-line">
            <motion.span
              className="absolute inset-0 origin-left bg-[linear-gradient(90deg,var(--color-accent),var(--color-iris))]"
              style={{ scaleX: scrollYProgress }}
            />
          </span>
        </Container>
      </div>
    </div>
  );
}

/** Mobile and reduced motion: a simple vertical list. */
function VerticalList({ list }: { list: Project[] }) {
  return (
    <Container>
      <ul className="mt-14 space-y-14">
        {list.map((project) => (
          <li key={project.slug}>
            <Reveal>
              <ProjectPanel project={project} stacked />
            </Reveal>
          </li>
        ))}
      </ul>
    </Container>
  );
}

export function SelectedWork() {
  const reduceMotion = useReducedMotion();
  const desktop = useMediaQuery("(min-width: 1024px)");
  const horizontal = desktop && !reduceMotion;

  return (
    <section aria-label="Selected work" className="relative border-t border-line pt-24 sm:pt-32">
      <Container>
        <SectionHeader
          index={workContent.index}
          label={workContent.label}
          title={workContent.title}
          intro={workContent.intro}
        />
      </Container>

      {horizontal ? <HorizontalTrack list={featuredProjects} /> : <VerticalList list={featuredProjects} />}

      <Container className="py-16 sm:py-24">
        <Reveal>
          <Button href="/portfolio/" label="Work" variant="ghost">
            View all work
          </Button>
        </Reveal>
      </Container>
    </section>
  );
}
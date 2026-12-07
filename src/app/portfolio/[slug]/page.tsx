import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectDetail } from "@/components/sections/portfolio/ProjectDetail";
import { ProjectNext } from "@/components/sections/portfolio/ProjectNext";
import { JsonLd } from "@/components/seo/JsonLd";
import { STATUS_META } from "@/components/ui/StatusBadge";
import { getProjectMedia } from "@/config/cloudinary-assets";
import { featuredProjects, getProject } from "@/content/projects";
import { hasAsset, imageUrl } from "@/lib/cloudinary";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema, graph, projectSchema, webPageSchema } from "@/lib/structured-data";

export const dynamicParams = false;

export function generateStaticParams() {
  return featuredProjects.map((project) => ({ slug: project.slug }));
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project || !project.hasDetailPage) return {};

  return buildMetadata({
    title: project.seoTitle,
    description: project.seoDescription,
    path: `/portfolio/${project.slug}/`,
  });
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project || !project.hasDetailPage) notFound();

  const path = `/portfolio/${project.slug}/`;
  const cover = getProjectMedia(project.slug).cover;
  const image = hasAsset(cover.src)
    ? imageUrl(cover.src, { width: 1200, height: 630, crop: "fill", gravity: "north", format: "jpg" })
    : undefined;

  return (
    <>
      <JsonLd
        data={graph(
          webPageSchema({ name: project.name, description: project.seoDescription, path }),
          projectSchema({
            name: project.name,
            description: project.seoDescription,
            path,
            technologies: project.restricted ? [] : project.technologies,
            statusLabel: STATUS_META[project.status].label,
            image,
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Work", path: "/portfolio/" },
            { name: project.name, path },
          ]),
        )}
      />
      <ProjectDetail project={project} />
      <ProjectNext slug={project.slug} />
    </>
  );
}
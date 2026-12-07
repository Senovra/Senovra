import type { Project, ProjectSlug } from "@/types";

/**
 * Project information. Written from what Senovra has confirmed plus its
 * standard way of working. Edit freely: add real details, features and
 * outcomes in `sections` when you are ready to share them.
 * `restricted: true` = no gallery, video or link; description and homepage image only.
 */
export const projects: Project[] = [
  {
    slug: "vinds-tea",
    index: "01",
    name: "Vinds Tea International",
    kicker: "Corporate website & digital experience",
    summary: "A premium corporate website and digital experience, currently in development.",
    status: "in-development",
    category: "Corporate website",
    services: ["website-development", "ui-ux-design"],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    description: [
      "Vinds Tea International is Senovra’s flagship project: a premium corporate website and digital experience for an international tea company.",
      "The project is in active development and has not launched. It is a corporate information website for the company.",
      "The goal is a website that presents the company with the polish and clarity expected of a premium international brand, while staying fast, accessible and easy to maintain.",
    ],
    sections: [
      {
        title: "The brief",
        paragraphs: [
          "A corporate information website that introduces the company and what it offers to an international audience, with the quality of presentation a premium tea brand calls for.",
        ],
      },
      {
        title: "Our approach",
        paragraphs: [
          "We start with structure: deciding what an international visitor needs to understand first, then designing each page around that sequence. Design and engineering are developed together, so layouts, typography and motion are specified in a way that can be built cleanly and perform well on every device.",
          "Performance, accessibility and search visibility are treated as requirements from the first line of code, not as a final polish.",
        ],
      },
      {
        title: "Where it stands",
        paragraphs: [
          "The website is in development and has not launched. A full case study will be published here once it is live.",
        ],
      },
    ],
    restricted: false,
    hasDetailPage: true,
    flagship: true,
    seoTitle: "Vinds Tea International",
    seoDescription:
      "Vinds Tea International: a premium corporate website and digital experience built by Senovra, currently in development.",
  },
  {
    slug: "giara",
    index: "02",
    name: "GIARA Investments",
    kicker: "Corporate platform for an investment firm",
    summary: "A corporate platform for a Dubai-based investment firm, currently in development.",
    status: "in-development",
    category: "Corporate platform",
    services: ["website-development", "ui-ux-design"],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    description: [
      "GIARA Investments is a Dubai-based investment firm. Senovra is building its corporate platform: the website that presents the firm, its projects and its story, and gives visitors a clear way to get in touch.",
      "The project is currently in development.",
    ],
    sections: [
      {
        title: "The brief",
        paragraphs: [
          "A corporate platform with the tone an investment firm needs: restrained, confident and clear, with the firm’s projects and information easy to find and a straightforward way to enquire.",
        ],
      },
      {
        title: "Our approach",
        paragraphs: [
          "We design for credibility first. Typography, spacing and imagery are kept disciplined, navigation is kept simple, and every page has one clear purpose. The build is structured so the platform can grow as the firm adds projects and content.",
        ],
      },
      {
        title: "Where it stands",
        paragraphs: ["The platform is in development. More detail will be added as it moves toward launch."],
      },
    ],
    restricted: false,
    hasDetailPage: true,
    seoTitle: "GIARA Investments",
    seoDescription:
      "GIARA Investments: a corporate platform for a Dubai-based investment firm, built by Senovra and currently in development.",
  },
  {
    slug: "duty-free-store",
    index: "03",
    name: "Duty Free Store",
    kicker: "Retail point-of-sale system",
    summary: "A professional point-of-sale system for duty-free operations in the Maldives.",
    status: "delivered-maintained",
    category: "Custom software",
    services: ["custom-software", "web-applications"],
    technologies: ["React", "TypeScript", "Node.js", "PostgreSQL"],
    description: [
      "Duty Free Store is a professional retail point-of-sale system built for duty-free operations in the Maldives.",
      "It handles day-to-day retail sales and gives the business a clear view of how it is trading, through sales reporting that covers payment breakdown, gross profit and detailed sales.",
      "The system has been delivered and is currently under maintenance by Senovra.",
    ],
    sections: [
      {
        title: "The brief",
        paragraphs: [
          "A dependable point-of-sale system for a retail environment where speed and accuracy at the counter matter, paired with reporting the business can rely on.",
        ],
      },
      {
        title: "Our approach",
        paragraphs: [
          "Software like this has to work the same way every time. We designed the system around the way a counter operates, kept screens plain and fast to use, and built the reporting so the figures are easy to read and cross-check.",
        ],
      },
      {
        title: "Ongoing maintenance",
        paragraphs: [
          "Delivery was the start, not the end. Senovra continues to maintain the system, keeping it updated, stable and ready for changes as the business needs them.",
        ],
      },
    ],
    scope: [
      { title: "Point of sale", text: "Retail sales handling for duty-free operations." },
      {
        title: "Sales reporting",
        text: "Dashboards covering payment breakdown (cash and card), gross profit and detailed sales.",
      },
    ],
    restricted: false,
    hasDetailPage: true,
    seoTitle: "Duty Free Store",
    seoDescription:
      "Duty Free Store: a professional retail point-of-sale system for Maldives duty-free operations, built and maintained by Senovra.",
  },
  {
    slug: "offscript",
    index: "04",
    name: "Offscript",
    kicker: "Custom website for a media company",
    summary: "A custom-built website for a media company with connections to Bangladesh and Sri Lanka.",
    status: "delivered",
    category: "Website",
    services: ["website-development"],
    technologies: [],
    description: [
      "Offscript is a media company with connections to Bangladesh and Sri Lanka. Senovra built its website from the ground up, rather than adapting a template.",
      "The website has been delivered.",
    ],
    sections: [
      {
        title: "The brief",
        paragraphs: [
          "A website with the presence of a media company: confident, direct and distinctive, rather than a generic corporate layout.",
        ],
      },
      {
        title: "Our approach",
        paragraphs: [
          "We built the website around the company’s own identity, with bold typography and a layout that works across screen sizes. Because it was custom-built, every element is there for a reason and the site stays quick to load.",
        ],
      },
    ],
    restricted: true,
    hasDetailPage: true,
    seoTitle: "Offscript",
    seoDescription:
      "Offscript: a custom-built website for a media company with connections to Bangladesh and Sri Lanka, delivered by Senovra.",
  },
  {
    slug: "salon-zen",
    index: "05",
    name: "Salon Zen",
    kicker: "Salon management & booking platform",
    summary: "A salon management and booking platform.",
    status: "delivered",
    category: "Web application",
    services: ["web-applications"],
    technologies: ["React", "Node.js"],
    description: ["A salon management and booking platform."],
    restricted: false,
    hasDetailPage: false,
    seoTitle: "Salon Zen",
    seoDescription: "Salon Zen: a salon management and booking platform delivered by Senovra.",
  },
  {
    slug: "eatsafe",
    index: "06",
    name: "EatSafe",
    kicker: "Diet recommendation platform",
    summary: "A diet recommendation platform.",
    status: "delivered",
    category: "Web application",
    services: ["web-applications"],
    technologies: ["React", "Node.js"],
    description: ["A diet recommendation platform."],
    restricted: false,
    hasDetailPage: false,
    seoTitle: "EatSafe",
    seoDescription: "EatSafe: a diet recommendation platform delivered by Senovra.",
  },
  {
    slug: "safesure",
    index: "07",
    name: "SafeSure",
    kicker: "Vehicle insurance platform",
    summary: "A vehicle insurance platform.",
    status: "delivered",
    category: "Web application",
    services: ["web-applications"],
    technologies: ["React", "Node.js"],
    description: ["A vehicle insurance platform."],
    restricted: false,
    hasDetailPage: false,
    seoTitle: "SafeSure",
    seoDescription: "SafeSure: a vehicle insurance platform delivered by Senovra.",
  },
];

/** Projects that get their own page: Vinds Tea, GIARA, Duty Free Store, Offscript. */
export const featuredProjects = projects.filter((project) => project.hasDetailPage);

/** Compact "also delivered" entries. */
export const otherProjects = projects.filter((project) => !project.hasDetailPage);

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function projectHref(project: Project): string {
  return project.hasDetailPage ? `/portfolio/${project.slug}/` : "/portfolio/";
}

export function nextFeaturedProject(slug: ProjectSlug): Project {
  const index = featuredProjects.findIndex((project) => project.slug === slug);
  return featuredProjects[(index + 1) % featuredProjects.length];
}
import type { Service, ServiceSlug } from "@/types";

export const services: Service[] = [
  {
    slug: "website-development",
    index: "01",
    name: "Website Development",
    short: "Corporate and business websites, engineered for speed and clarity.",
    answer:
      "Senovra designs and builds custom corporate and business websites that are fast, responsive, accessible and easy to maintain.",
    description:
      "Every website is built around the client’s purpose rather than a template. We plan the architecture first, then build responsive pages with clean, maintainable code, treating performance, accessibility and search visibility as requirements from the first day.",
    capabilities: [
      "Corporate websites",
      "Business websites",
      "Custom website experiences",
      "Responsive development",
      "Performance optimisation",
      "Website architecture",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js"],
    href: "/services/#website-development",
  },
  {
    slug: "web-applications",
    index: "02",
    name: "Web Application Development",
    short: "Portals, dashboards and platforms built around real workflows.",
    answer:
      "Senovra builds custom web applications, from business portals and administrative dashboards to customer platforms with authentication and database-driven features.",
    description:
      "When a website needs to do real work, we build the application behind it: secure sign-in, structured data, clear interfaces and the logic that connects them. Each application is shaped around how the people using it actually work.",
    capabilities: [
      "Custom web applications",
      "Business portals",
      "Administrative dashboards",
      "Customer platforms",
      "Authentication systems",
      "Database-driven applications",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL", "MongoDB"],
    href: "/services/#web-applications",
  },
  {
    slug: "ui-ux-design",
    index: "03",
    name: "UI/UX Design",
    short: "Interfaces and journeys designed together with the engineering.",
    answer:
      "Senovra designs interfaces and user experiences for the websites and applications it builds, from user journeys and wireframes to interactive prototypes and design systems.",
    description:
      "Design and engineering happen together, so what is designed is what gets built. We map how people move through a product, define a consistent visual and interaction system, and prototype the important moments before development begins.",
    capabilities: [
      "User interface design",
      "User experience design",
      "User journey planning",
      "Wireframes",
      "Interactive prototypes",
      "Design systems",
    ],
    technologies: ["Figma", "Design systems", "Interactive prototyping"],
    href: "/services/#ui-ux-design",
  },
  {
    slug: "e-commerce",
    index: "04",
    name: "E-commerce Development",
    short: "Custom online stores, from catalogue to checkout.",
    answer:
      "Senovra builds custom online stores with product catalogues, considered shopping experiences, and checkout and payment integrations.",
    description:
      "We build stores around the products and the customers, not around a generic storefront. Catalogue structure, browsing, cart and checkout are designed for clarity, then connected to the payment and operations systems the business relies on.",
    capabilities: [
      "Custom online stores",
      "Product and catalogue systems",
      "Shopping experiences",
      "Checkout and payment integrations",
      "E-commerce optimisation",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL"],
    href: "/services/#e-commerce",
  },
  {
    slug: "custom-software",
    index: "05",
    name: "Custom Software Solutions",
    short: "Business-specific software shaped around how you operate.",
    answer:
      "Senovra builds business-specific software: workflow tools, management systems, dashboards and integrations shaped around how an organisation actually works.",
    description:
      "Some problems don’t fit off-the-shelf tools. We design and build the system around the process, from data architecture to the screens people use every day, and connect it to the other systems the business already depends on.",
    capabilities: [
      "Business-specific software",
      "Workflow solutions",
      "Management systems",
      "Custom dashboards",
      "Database architecture",
      "API and system integrations",
    ],
    technologies: ["TypeScript", "Node.js", "React", "PostgreSQL", "REST APIs"],
    href: "/services/#custom-software",
  },
  {
    slug: "website-maintenance",
    index: "06",
    name: "Website Maintenance & Support",
    short: "Updates, fixes and support that keep a website in good shape.",
    answer:
      "Senovra maintains websites after launch: content and software updates, security updates, bug fixing, performance improvements and ongoing technical support.",
    description:
      "A website is never finished the day it launches. We keep it current, secure and fast, fix problems when they appear, and stay available for the changes a growing business needs.",
    capabilities: [
      "Website updates",
      "Technical maintenance",
      "Bug fixing",
      "Performance improvements",
      "Security updates",
      "Ongoing technical support",
    ],
    technologies: ["Git", "Next.js", "React", "TypeScript"],
    href: "/services/website-maintenance/",
  },
];

export function getService(slug: ServiceSlug): Service {
  const service = services.find((item) => item.slug === slug);
  if (!service) throw new Error(`Unknown service: ${slug}`);
  return service;
}
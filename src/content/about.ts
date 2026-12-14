import { siteConfig } from "@/config/site";
import type { Principle } from "@/types";

export const aboutHero = {
  label: "About",
  title: "Engineering-led\n*web & software* development.",
  intro:
    "Senovra is a web development and software company in Colombo, Sri Lanka. We build custom websites, web applications and business software, and we look after them once they’re live.",
};

export interface AboutSection {
  index: string;
  label: string;
  title: string;
  paragraphs: string[];
}

export const aboutSections: AboutSection[] = [
  {
    index: "01",
    label: "Who we are",
    title: "A development company that *finishes* what it starts.",
    paragraphs: [
      "Senovra is a web development and software company based in Colombo, Sri Lanka. We build custom websites, web applications and business software, and we maintain what we build.",
      "We work with businesses that want their digital products to be dependable as well as well designed.",
    ],
  },
  {
    index: "02",
    label: "What we do",
    title: "Six disciplines, one *standard.*",
    paragraphs: [
      "Our work covers website development, web applications, UI/UX design, e-commerce, custom software, and website maintenance and support.",
      "Design and engineering happen together, so what is designed is what gets built.",
    ],
  },
  {
    index: "03",
    label: "Why Senovra exists",
    title: "Digital products that are built *properly.*",
    paragraphs: [
      "Too many websites are assembled from templates and left alone after launch. Senovra exists to build digital products properly, planned with care, fast, accessible and made to last, and to keep them in good shape afterwards.",
    ],
  },
  {
    index: "04",
    label: "Our philosophy",
    title: "Precision over *decoration.*",
    paragraphs: [
      "Every element on a page should earn its place, every interaction should have a purpose, and every line of code should be something we are comfortable maintaining.",
      "“Your Vision. Perfected.” is the standard we hold ourselves to: take what a client imagines and deliver it with care.",
    ],
  },
  {
    index: "05",
    label: "How we approach projects",
    title: "Understand, plan, design, build, *support.*",
    paragraphs: [
      "We start by understanding what the project must achieve and who it is for. We plan the structure before designing, design before building, and test before launching.",
      "After launch we stay available for updates, fixes and support.",
    ],
  },
  {
    index: "06",
    label: "Our journey",
    title: "A development journey, *in progress.*",
    paragraphs: [
      `Senovra began in ${siteConfig.foundingYear}. Since then we have delivered websites and software for clients across retail, media, insurance and beauty, and we are currently building corporate platforms for an investment firm and a tea company.`,
    ],
  },
];

export const principles: Principle[] = [
  {
    index: "01",
    title: "Engineered, not templated",
    text: "Each project starts from the client’s purpose. Structure, design and code are made for the job, not adapted from a generic starting point.",
  },
  {
    index: "02",
    title: "Performance is a feature",
    text: "Fast pages are easier to use and easier to find. We build lean, optimise media carefully and avoid weight that doesn’t earn its place.",
  },
  {
    index: "03",
    title: "Accessible by default",
    text: "Semantic structure, keyboard access, readable contrast and respect for reduced-motion preferences are part of the build, not an extra.",
  },
  {
    index: "04",
    title: "Built to be maintained",
    text: "Clean architecture and reusable components mean a site can keep evolving without becoming fragile.",
  },
  {
    index: "05",
    title: "Honest communication",
    text: "Clear scope, straightforward updates and plain answers, including when the answer is that something isn’t the right approach.",
  },
];

export const commitments: string[] = [
  "Clear scoping and straightforward communication from first conversation to launch.",
  "Work that is tested across devices and browsers before it ships.",
  "Support after launch, not just delivery.",
  "Respect for client confidentiality: we only show client work with permission.",
];

export const atAGlance: Array<{ label: string; value: string }> = [
  { label: "Based in", value: "Colombo, Sri Lanka" },
  { label: "Founded", value: String(siteConfig.foundingYear) },
  { label: "Focus", value: "Websites, web applications and software" },
  { label: "After launch", value: "Maintenance and ongoing support" },
];
import type { ProcessStep } from "@/types";

export const processSteps: ProcessStep[] = [
  {
    index: "01",
    title: "Discover",
    summary:
      "We learn what the project must achieve, who it is for and what constraints it has, and write it down so everyone agrees.",
  },
  {
    index: "02",
    title: "Plan",
    summary:
      "Site structure, features and technical architecture are decided before any design or code, so the build has a clear shape.",
  },
  {
    index: "03",
    title: "Design",
    summary:
      "Interfaces, journeys and interactions are designed and reviewed with you, with the engineering in mind from the start.",
  },
  {
    index: "04",
    title: "Build",
    summary:
      "We develop in stages you can review, with performance, accessibility and search visibility built in rather than added later.",
  },
  {
    index: "05",
    title: "Launch",
    summary:
      "Testing across devices, a production build and a careful release, with the details checked before the site goes live.",
  },
  {
    index: "06",
    title: "Support",
    summary:
      "Maintenance, updates and technical support keep the site secure, fast and ready for what comes next.",
  },
];
import "./service-icon.css";
import { cn } from "@/lib/utils";
import type { ServiceSlug } from "@/types";

/** Line paths for each service icon, drawn on a 24 x 24 grid. */
const PATHS: Record<ServiceSlug, string[]> = {
  // A browser window
  "website-development": [
    "M5 4h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z",
    "M3 9h18",
    "M6.5 6.5h.01",
    "M7 13h6",
    "M7 16h10",
  ],
  // A dashboard of panels
  "web-applications": [
    "M4.5 3h5A1.5 1.5 0 0 1 11 4.5v7A1.5 1.5 0 0 1 9.5 13h-5A1.5 1.5 0 0 1 3 11.5v-7A1.5 1.5 0 0 1 4.5 3z",
    "M14.5 3h5A1.5 1.5 0 0 1 21 4.5v3A1.5 1.5 0 0 1 19.5 9h-5A1.5 1.5 0 0 1 13 7.5v-3A1.5 1.5 0 0 1 14.5 3z",
    "M14.5 11h5a1.5 1.5 0 0 1 1.5 1.5v7a1.5 1.5 0 0 1-1.5 1.5h-5a1.5 1.5 0 0 1-1.5-1.5v-7a1.5 1.5 0 0 1 1.5-1.5z",
    "M4.5 15h5A1.5 1.5 0 0 1 11 16.5v3A1.5 1.5 0 0 1 9.5 21h-5A1.5 1.5 0 0 1 3 19.5v-3A1.5 1.5 0 0 1 4.5 15z",
  ],
  // A pen tool
  "ui-ux-design": [
    "M12 19l7-7 3 3-7 7-3-3z",
    "M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z",
    "M2 2l7.586 7.586",
    "M9 11a2 2 0 1 0 4 0a2 2 0 1 0-4 0",
  ],
  // A shopping bag
  "e-commerce": [
    "M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z",
    "M3 6h18",
    "M16 10a4 4 0 0 1-8 0",
  ],
  // Code brackets
  "custom-software": ["M16 18l6-6-6-6", "M8 6l-6 6 6 6", "M14 4l-4 16"],
  // A wrench
  "website-maintenance": [
    "M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z",
  ],
};

interface ServiceIconProps {
  slug: ServiceSlug;
  className?: string;
}

/** A line icon for a service. It draws itself when an ancestor with class "icon-host" is hovered or focused. */
export function ServiceIcon({ slug, className }: ServiceIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn("icon-draw", className)}
    >
      {PATHS[slug].map((d) => (
        <path key={d} d={d} pathLength={1} />
      ))}
    </svg>
  );
}
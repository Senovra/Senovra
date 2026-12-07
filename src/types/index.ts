export type ServiceSlug =
  | "website-development"
  | "web-applications"
  | "ui-ux-design"
  | "e-commerce"
  | "custom-software"
  | "website-maintenance";

export type ProjectSlug =
  | "vinds-tea"
  | "giara"
  | "duty-free-store"
  | "offscript"
  | "salon-zen"
  | "eatsafe"
  | "safesure";

export type ProjectStatus = "in-development" | "delivered" | "delivered-maintained";

export type ContactTopic = "project" | "maintenance" | "additional" | "other";

export interface NavItem {
  label: string;
  href: string;
  index?: string;
}

export interface NavGroup {
  title: string;
  links: NavItem[];
}

/* ---------- Cloudinary asset slots ---------- */

/** Where the image is cropped around when it has to be cut to a different shape. */
export type Focus =
  | "auto"
  | "center"
  | "north"
  | "south"
  | "east"
  | "west"
  | "north_east"
  | "north_west"
  | "south_east"
  | "south_west";

export interface AssetRef {
  /** Paste the Cloudinary link here. Empty = the site shows its designed fallback. */
  src: string;
  /** Describes the image for screen readers and search engines. */
  alt: string;
  /** Optional: which part of the image to keep when cropping. Default "north" (top). */
  focus?: Focus;
  /** Optional: 1 = whole image, 1.3 = zoom in 30%. Use it if a screenshot looks too small. */
  zoom?: number;
}

export interface VideoAssetRef {
  src: string;
  /** Optional poster image link. If empty, one is generated from the video. */
  poster: string;
  alt: string;
}

export interface ProjectMedia {
  cover: AssetRef;
  gallery: AssetRef[];
  video?: VideoAssetRef;
}

export interface AssetLibrary {
  logoFullTransparent: AssetRef;
  logoFullNavy: AssetRef;
  logoGlobe: AssetRef;
  /** Optional dedicated social-sharing image (1200x630 works best). */
  social: AssetRef;
  projects: Record<ProjectSlug, ProjectMedia>;
}

/* ---------- Content ---------- */

export interface Service {
  slug: ServiceSlug;
  index: string;
  name: string;
  short: string;
  answer: string;
  description: string;
  capabilities: string[];
  technologies: string[];
  href: string;
}

export interface ProjectSection {
  title: string;
  paragraphs: string[];
}

export interface Project {
  slug: ProjectSlug;
  index: string;
  name: string;
  kicker: string;
  summary: string;
  status: ProjectStatus;
  category: string;
  services: ServiceSlug[];
  technologies: string[];
  /** Overview paragraphs (also used for search engines). */
  description: string[];
  /** Longer written sections shown on the project page. */
  sections?: ProjectSection[];
  /** Optional "what we built" blocks. */
  scope?: { title: string; text: string }[];
  /** Restricted: no gallery, video or link; only the description and homepage image. */
  restricted: boolean;
  hasDetailPage: boolean;
  flagship?: boolean;
  seoTitle: string;
  seoDescription: string;
}

export interface StatusMeta {
  label: string;
  tone: "live" | "building" | "maintained";
}

export interface Faq {
  question: string;
  answer: string;
}

export interface ProcessStep {
  index: string;
  title: string;
  summary: string;
}

export interface Principle {
  index: string;
  title: string;
  text: string;
}
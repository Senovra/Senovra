import type { NavGroup, NavItem } from "@/types";

export const primaryNav: NavItem[] = [
  { label: "About", href: "/about/", index: "01" },
  { label: "Work", href: "/portfolio/", index: "02" },
  { label: "Services", href: "/services/", index: "03" },
  { label: "Pricing", href: "/pricing/", index: "04" },
  { label: "Contact", href: "/contact/", index: "05" },
];

export const footerNav: NavGroup[] = [
  {
    title: "Explore",
    links: [
      { label: "About", href: "/about/" },
      { label: "Work", href: "/portfolio/" },
      { label: "Services", href: "/services/" },
      { label: "Pricing", href: "/pricing/" },
      { label: "Contact", href: "/contact/" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Website Development", href: "/services/#website-development" },
      { label: "Web Applications", href: "/services/#web-applications" },
      { label: "Website Maintenance", href: "/services/website-maintenance/" },
    ],
  },
];

export const legalNav: NavItem[] = [
  { label: "Privacy Policy", href: "/privacy/" },
  { label: "Terms & Conditions", href: "/terms/" },
];
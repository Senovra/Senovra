import { WEB3FORMS_ACCESS_KEY } from "@/config/form-key";

/**
 * Core company details. These feed the header, footer, contact page,
 * SEO metadata and structured data, so they only need changing here.
 */
export const siteConfig = {
  name: "Senovra",
  tagline: "Your Vision. Perfected.",
  /** Public address of the live site, no trailing slash. */
  url: "https://www.senovra.com",
  homeTitle: "Senovra | Custom Websites, Web Applications & Software",
  description:
    "Senovra builds custom websites, web applications and business software, and maintains them after launch.",
  keywords: [
    "web development Sri Lanka",
    "custom website development",
    "web application development",
    "custom software development",
    "UI/UX design",
    "e-commerce development",
    "website maintenance plans",
    "Senovra",
  ],
  foundingYear: 2025,
  locale: "en-GB",
  ogLocale: "en_GB",
  themeColor: "#080a2a",

  /** General enquiries: new websites, new maintenance plans, proposals. */
  email: "info@senovra.com",
  /** Support: issues with websites we built, maintenance. */
  supportEmail: "support@senovra.com",
  /** Legal matters: used in the Privacy Policy and Terms & Conditions. */
  legalEmail: "legal@senovra.com",
  phone: "+94 70 583 1194",
  phoneHref: "+94705831194",
  address: {
    locality: "Colombo",
    country: "Sri Lanka",
    countryCode: "LK",
  },

  social: {
    linkedin: "https://www.linkedin.com/company/senovra/",
    instagram: "https://www.instagram.com/bysenovra/",
  },

  /**
   * WhatsApp chat button and the "Continue on WhatsApp" option in the planner.
   * number: the full international number with no "+", spaces or dashes
   *         (94 is Sri Lanka). It must be a number that is on WhatsApp.
   * enabled: set to false to hide WhatsApp everywhere on the site.
   */
  whatsapp: {
    enabled: true as boolean,
    number: "94705831194",
  },

  /**
   * The opening animation.
   * oncePerSession: true  = plays on a visitor's first page only (recommended).
   * oncePerSession: false = plays on every full page load.
   * While you are developing (npm run dev) it always plays on every reload.
   */
  loader: {
    oncePerSession: true,
  },

  /**
   * Contact form (free Web3Forms plan).
   * The access key lives in src/config/form-key.ts, so it is never lost
   * when this file is replaced.
   */
  contactForm: {
    accessKey: WEB3FORMS_ACCESS_KEY,
    endpoint: "https://api.web3forms.com/submit",
  },

  verification: {
    google: "",
    bing: "",
  },
} as const;

export type SiteConfig = typeof siteConfig;
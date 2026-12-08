import type { AssetLibrary, ProjectMedia, ProjectSlug } from "@/types";

/**
 * ─────────────────────────────────────────────────────────────
 *  CLOUDINARY ASSETS: THE ONLY FILE YOU NEED TO PASTE LINKS INTO
 * ─────────────────────────────────────────────────────────────
 *  1. In Cloudinary (Media Library), open an asset and copy its URL:
 *       https://res.cloudinary.com/css2xcvk/image/upload/v123/name.png
 *  2. Paste it between the quotes of the matching `src: ""`.
 *
 *  GOOD TO KNOW
 *    - Leave a slot empty ("") and the site shows a designed fallback.
 *    - Don't add sizes or effects to the link; the site does that.
 *
 *  IMAGE LOOKS TOO SMALL OR CUT OFF?  Two optional settings per image:
 *    zoom:  1 = whole image, 1.2 = zoom in 20%, 1.5 = zoom in 50%.
 *    focus: which part to keep when cropping:
 *           "north" (top, best for website screenshots), "center",
 *           "south", "auto" (Cloudinary picks), "north_west", "north_east".
 *    Example: { src: "...", alt: "...", zoom: 1.3, focus: "north_west" }
 * ─────────────────────────────────────────────────────────────
 */

const emptyGallery = (label: string): ProjectMedia["gallery"] => [
  { src: "", alt: `${label}: additional screen 1`, focus: "north", zoom: 1.1 },
  { src: "", alt: `${label}: additional screen 2`, focus: "north", zoom: 1.1 },
  { src: "", alt: `${label}: additional screen 3`, focus: "north", zoom: 1.1 },
];

export const assets: AssetLibrary = {
  /* ---------------- BRAND ---------------- */
  logoFullTransparent: { src: "https://res.cloudinary.com/css2xcvk/image/upload/v1792555517/Senovra_Official_Logo_Transparent_Background.png", alt: "Senovra" },
  logoFullNavy: { src: "https://res.cloudinary.com/css2xcvk/image/upload/v1796498815/Senovra_Logo_Official.png", alt: "Senovra" },
  logoGlobe: {
    src: "https://res.cloudinary.com/css2xcvk/image/upload/v1796498815/Senovra_Logo_Only.png",
    alt: "Senovra globe mark",
  },
  // Optional 1200x630 image used when the site is shared on social media.
  social: { src: "https://res.cloudinary.com/css2xcvk/image/upload/v1796700772/Senovra_Sharing_Image_1200x630.jpg", alt: "Senovra: Your Vision. Perfected." },

  /* ---------------- PROJECTS ---------------- */
  projects: {
    // Flagship, in development. Image coming soon; a designed fallback shows until then.
    "vinds-tea": {
      cover: { src: "https://res.cloudinary.com/css2xcvk/image/upload/v1796499051/VindsTea.png", alt: "Vinds Tea International website preview", focus: "north", zoom: 1.15 },
      gallery: emptyGallery("Vinds Tea International"),
      video: { src: "", poster: "", alt: "Vinds Tea International website walkthrough" },
    },

    giara: {
      cover: { src: "https://res.cloudinary.com/css2xcvk/image/upload/v1796368616/GIARA.png", alt: "GIARA Investments website homepage", focus: "center", zoom: 1.15 },
      gallery: emptyGallery("GIARA Investments"),
      video: { src: "", poster: "", alt: "GIARA Investments website walkthrough" },
    },

    "duty-free-store": {
      // Dense dashboard: zoomed in so the figures are readable.
      cover: { src: "https://res.cloudinary.com/css2xcvk/image/upload/v1796368657/DutyFree.jpg", alt: "Duty Free Store point-of-sale dashboard", focus: "north_west", zoom: 1.35 },
      gallery: emptyGallery("Duty Free Store"),
      video: { src: "", poster: "", alt: "Duty Free Store system walkthrough" },
    },

    // Restricted: homepage image only. Do not add a gallery or video.
    offscript: {
      cover: { src: "https://res.cloudinary.com/css2xcvk/image/upload/v1796368615/Offscript.png", alt: "Offscript website homepage", focus: "center", zoom: 1.1 },
      gallery: [],
    },

    "salon-zen": {
      cover: { src: "https://res.cloudinary.com/css2xcvk/image/upload/v1796368615/SalonZen.png", alt: "Salon Zen website homepage", focus: "north", zoom: 1.1 },
      gallery: [],
    },

    eatsafe: {
      cover: { src: "https://res.cloudinary.com/css2xcvk/image/upload/v1796368615/EatSafe.png", alt: "EatSafe website homepage", focus: "north", zoom: 1.15 },
      gallery: [],
    },

    safesure: {
      cover: { src: "https://res.cloudinary.com/css2xcvk/image/upload/v1796368615/SafeSure.png", alt: "SafeSure application screens", focus: "center", zoom: 1 },
      gallery: [],
    },
  },
};

export function getProjectMedia(slug: ProjectSlug): ProjectMedia {
  return assets.projects[slug];
}
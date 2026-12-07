import type { Focus } from "@/types";

/**
 * Cloudinary helpers.
 * Take the plain link pasted into cloudinary-assets.ts and turn it into
 * optimised, responsive, correctly cropped image and video URLs.
 * Only public delivery URLs are used; no secrets are involved.
 */

const UPLOAD = "/upload/";
const PLAYER_HOST = "player.cloudinary.com";

export const IMAGE_WIDTHS = [320, 480, 640, 828, 1080, 1280, 1600, 1920, 2560] as const;

export type CropMode = "fill" | "fit" | "limit" | "pad" | "scale" | "thumb";

export interface ImageOptions {
  width?: number;
  height?: number;
  /** width / height. With `width`, the height is worked out and the image is cropped to fit. */
  ratio?: number;
  crop?: CropMode;
  gravity?: Focus | "face";
  /** Same as gravity: which part to keep when cropping. */
  focus?: Focus;
  /** 1 = whole image, above 1 zooms in before cropping. */
  zoom?: number;
  quality?: "auto" | "auto:eco" | "auto:good" | "auto:best" | number;
  format?: "auto" | "jpg" | "png" | "webp" | "avif";
  /** e.g. "rgb:050816" or "transparent" */
  background?: string;
  blur?: number;
}

export interface VideoSource {
  src: string;
  type: string;
}

/**
 * Accepts whatever was pasted (a plain link, an <img> snippet, or a
 * Cloudinary player embed) and returns a clean https link, or "" if none.
 */
export function cleanAssetUrl(input?: string | null): string {
  if (!input) return "";
  let value = input.trim();

  const srcMatch = value.match(/\bsrc\s*=\s*["']([^"']+)["']/i);
  if (srcMatch) value = srcMatch[1].trim();

  value = value.replace(/^["'<]+|["'>]+$/g, "").replace(/&amp;/g, "&").trim();
  if (!/^https?:\/\//i.test(value)) return "";

  try {
    const url = new URL(value);
    if (url.hostname === PLAYER_HOST) {
      const cloud = url.searchParams.get("cloud_name");
      const publicId = url.searchParams.get("public_id");
      if (cloud && publicId) {
        return `https://res.cloudinary.com/${cloud}/video/upload/${publicId}`;
      }
      return "";
    }
  } catch {
    return "";
  }

  return value;
}

export function hasAsset(input?: string | null): boolean {
  return cleanAssetUrl(input) !== "";
}

export function isCloudinaryUrl(url: string): boolean {
  return /^https?:\/\/res\.cloudinary\.com\//i.test(url) && url.includes(UPLOAD);
}

function buildTransformation(o: ImageOptions): string {
  const height = o.height ?? (o.ratio && o.width ? Math.round(o.width / o.ratio) : undefined);
  const crop = o.crop ?? (height ? "fill" : o.width ? "limit" : undefined);
  const gravity = o.focus ?? o.gravity ?? (crop === "fill" ? "auto" : undefined);

  const steps: string[] = [];

  // Zoom: crop to the middle of the chosen area first, then fit to the final shape.
  if (o.zoom && o.zoom > 1 && crop === "fill") {
    const share = (1 / o.zoom).toFixed(3);
    steps.push(`c_crop,g_${gravity ?? "auto"},w_${share},h_${share}`);
  }

  steps.push(
    [
      crop ? `c_${crop}` : "",
      gravity ? `g_${gravity}` : "",
      o.width ? `w_${Math.round(o.width)}` : "",
      height ? `h_${height}` : "",
      o.background ? `b_${o.background}` : "",
      o.blur ? `e_blur:${Math.round(o.blur)}` : "",
      `f_${o.format ?? "auto"}`,
      `q_${o.quality ?? "auto"}`,
    ]
      .filter(Boolean)
      .join(","),
  );

  return steps.join("/");
}

function applyTransformation(url: string, transformation: string): string {
  if (!isCloudinaryUrl(url)) return url;
  const index = url.indexOf(UPLOAD);
  const head = url.slice(0, index + UPLOAD.length);
  const tail = url.slice(index + UPLOAD.length);
  return `${head}${transformation}/${tail}`;
}

function withExtension(url: string, ext: string): string {
  const [base, query] = url.split("?");
  const lastSegment = base.split("/").pop() ?? "";
  const swapped = /\.[a-z0-9]{2,5}$/i.test(lastSegment)
    ? base.replace(/\.[a-z0-9]{2,5}$/i, `.${ext}`)
    : `${base}.${ext}`;
  return query ? `${swapped}?${query}` : swapped;
}

/** Optimised image URL. Returns "" when no asset has been pasted. */
export function imageUrl(input: string | undefined | null, options: ImageOptions = {}): string {
  const url = cleanAssetUrl(input);
  if (!url) return "";
  return applyTransformation(url, buildTransformation(options));
}

/** `srcset` string for responsive images. Empty for non-Cloudinary links. */
export function imageSrcSet(
  input: string | undefined | null,
  widths: readonly number[] = IMAGE_WIDTHS,
  options: Omit<ImageOptions, "width" | "height"> = {},
): string {
  const url = cleanAssetUrl(input);
  if (!url || !isCloudinaryUrl(url)) return "";
  return widths.map((w) => `${imageUrl(url, { ...options, width: w })} ${w}w`).join(", ");
}

/** Tiny blurred preview used behind an image while it loads. */
export function lqipUrl(input: string | undefined | null): string {
  return imageUrl(input, { width: 24, quality: 30, format: "jpg", blur: 800 });
}

/** webm + mp4 sources so every browser gets an efficient format. */
export function videoSources(
  input: string | undefined | null,
  options: { width?: number } = {},
): VideoSource[] {
  const url = cleanAssetUrl(input);
  if (!url) return [];
  const width = options.width ?? 1280;

  if (!isCloudinaryUrl(url)) {
    return [{ src: url, type: /\.webm($|\?)/i.test(url) ? "video/webm" : "video/mp4" }];
  }

  return [
    {
      src: withExtension(applyTransformation(url, `c_limit,w_${width},vc_vp9,q_auto`), "webm"),
      type: "video/webm",
    },
    {
      src: withExtension(applyTransformation(url, `c_limit,w_${width},vc_h264,q_auto`), "mp4"),
      type: "video/mp4",
    },
  ];
}

/** Poster image: the pasted poster if there is one, else the first video frame. */
export function videoPoster(
  video: string | undefined | null,
  poster?: string | null,
  options: { width?: number } = {},
): string {
  const width = options.width ?? 1280;
  if (hasAsset(poster)) return imageUrl(poster, { width, format: "auto" });

  const url = cleanAssetUrl(video);
  if (!url || !isCloudinaryUrl(url)) return "";
  return withExtension(applyTransformation(url, `so_0,c_limit,w_${width},f_jpg,q_auto`), "jpg");
}
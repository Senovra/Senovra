"use client";

import { useState } from "react";
import {
  IMAGE_WIDTHS,
  cleanAssetUrl,
  hasAsset,
  imageSrcSet,
  imageUrl,
  isCloudinaryUrl,
} from "@/lib/cloudinary";
import { cn } from "@/lib/utils";
import type { AssetRef, Focus } from "@/types";

const POSITION: Record<Focus, string> = {
  auto: "center",
  center: "center",
  north: "center top",
  south: "center bottom",
  east: "right center",
  west: "left center",
  north_east: "right top",
  north_west: "left top",
  south_east: "right bottom",
  south_west: "left bottom",
};

interface MediaImageProps {
  asset: AssetRef;
  /** Tells the browser how wide the image will be, e.g. "(min-width:1024px) 50vw, 100vw". */
  sizes?: string;
  /** Fixes the box shape (width / height), e.g. 16 / 10. Omit if the parent sets the size. */
  ratio?: number;
  /** Only used when fit="cover": the shape Cloudinary crops to. */
  cropRatio?: number;
  /** Load immediately (use for the first image on a page only). */
  priority?: boolean;
  /**
   * contain (default) = the whole image is always visible, never cropped; any spare
   * space is filled by a soft blurred copy of the image.
   * cover = fills the box and crops (uses the asset's focus and zoom).
   */
  fit?: "contain" | "cover";
  /** Overrides the CSS focus point used with fit="cover". */
  position?: string;
  className?: string;
  fallbackLabel?: string;
  fallbackNote?: string;
  widths?: readonly number[];
}

function MediaFallback({ label, note }: { label?: string; note: string }) {
  return (
    <div
      className="absolute inset-0 flex flex-col justify-between overflow-hidden p-5 sm:p-7"
      role="img"
      aria-label={label ?? note}
      style={{
        background:
          "radial-gradient(90% 90% at 12% 0%, rgb(var(--tone, 167 139 250) / 0.38), transparent 60%), radial-gradient(80% 80% at 100% 100%, rgb(var(--tone-2, 244 160 190) / 0.3), transparent 60%), #0e1040",
      }}
    >
      <div aria-hidden="true" className="hex-lattice absolute inset-0 opacity-[0.12]" />
      <span className="meta relative">{note}</span>
      {label && (
        <span className="relative font-display text-[clamp(1.1rem,2.4vw,1.9rem)] font-medium leading-tight tracking-tight text-paper/90">
          {label}
        </span>
      )}
    </div>
  );
}

/** Cloudinary image that always fits: the whole picture is shown, with a soft blurred backdrop. */
export function MediaImage({
  asset,
  sizes = "100vw",
  ratio,
  cropRatio,
  priority = false,
  fit = "contain",
  position,
  className,
  fallbackLabel,
  fallbackNote = "Preview coming soon",
  widths = IMAGE_WIDTHS,
}: MediaImageProps) {
  const [failed, setFailed] = useState(false);
  const available = hasAsset(asset.src) && !failed;
  const url = cleanAssetUrl(asset.src);
  const cloud = available && isCloudinaryUrl(url);

  const focus: Focus = asset.focus ?? "north";
  const cover = fit === "cover";
  const crop = cover ? { ratio: cropRatio ?? ratio ?? 16 / 10, focus, zoom: asset.zoom } : {};

  const backdrop = cloud ? imageUrl(url, { width: 160, quality: 40, format: "jpg", blur: 400 }) : "";

  return (
    <div
      className={cn("relative overflow-hidden bg-ink-3", className)}
      style={ratio ? { aspectRatio: String(ratio) } : undefined}
    >
      {available ? (
        <>
          {!cover && backdrop && (
            <>
              <div
                aria-hidden="true"
                className="absolute inset-0 scale-125 bg-cover bg-center"
                style={{ backgroundImage: `url(${backdrop})` }}
              />
              <div aria-hidden="true" className="absolute inset-0 bg-ink/30" />
            </>
          )}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={imageUrl(url, { width: 1280, ...crop })}
            srcSet={imageSrcSet(url, widths, crop) || undefined}
            sizes={sizes}
            alt={asset.alt}
            loading={priority ? "eager" : "lazy"}
            decoding="async"
            fetchPriority={priority ? "high" : "auto"}
            className="absolute inset-0 h-full w-full"
            style={{
              objectFit: fit,
              objectPosition: cover ? (position ?? POSITION[focus]) : "center",
            }}
            onError={() => setFailed(true)}
          />
        </>
      ) : (
        <MediaFallback label={fallbackLabel} note={fallbackNote} />
      )}
    </div>
  );
}
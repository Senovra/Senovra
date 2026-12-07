"use client";

import { useState } from "react";
import { assets } from "@/config/cloudinary-assets";
import { hasAsset, imageUrl } from "@/lib/cloudinary";
import { cn } from "@/lib/utils";

type LogoVariant = "mark" | "wordmark" | "globe";

interface LogoProps {
  /** mark = globe + wordmark, wordmark = text only, globe = globe only. */
  variant?: LogoVariant;
  /** Height of the globe in pixels. */
  size?: number;
  className?: string;
}

/**
 * Senovra logo. The globe comes from Cloudinary; the wordmark is live type in
 * a flared serif that matches the logo lettering, so the logo still looks right
 * if the image is missing or fails to load.
 */
export function Logo({ variant = "mark", size = 32, className }: LogoProps) {
  const [failed, setFailed] = useState(false);
  const showGlobe = variant !== "wordmark" && hasAsset(assets.logoGlobe.src) && !failed;
  const showText = variant !== "globe" || !showGlobe;

  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      {showGlobe && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={imageUrl(assets.logoGlobe.src, { width: size * 3, format: "auto" })}
          alt={variant === "globe" ? assets.logoGlobe.alt : ""}
          height={size}
          decoding="async"
          className="shrink-0 object-contain"
          style={{ height: size, width: "auto" }}
          onError={() => setFailed(true)}
        />
      )}
      {showText && (
        <span
          className="font-brand uppercase leading-none tracking-[0.1em] text-paper"
          style={{ fontSize: Math.round(size * 0.6) }}
        >
          Senovra
        </span>
      )}
    </span>
  );
}
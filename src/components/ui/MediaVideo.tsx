"use client";

import { useReducedMotion } from "motion/react";
import { useState } from "react";
import { hasAsset, videoPoster, videoSources } from "@/lib/cloudinary";
import { cn } from "@/lib/utils";
import type { VideoAssetRef } from "@/types";

interface MediaVideoProps {
  asset: VideoAssetRef;
  ratio?: number;
  /** Silent looping background video (no controls). Falls back to controls if motion is reduced. */
  ambient?: boolean;
  className?: string;
}

/** Cloudinary video with webm/mp4 sources and a poster. Renders nothing if no video is set. */
export function MediaVideo({ asset, ratio = 16 / 9, ambient = false, className }: MediaVideoProps) {
  const reduceMotion = useReducedMotion();
  const [failed, setFailed] = useState(false);

  if (!hasAsset(asset.src) || failed) return null;

  const sources = videoSources(asset.src);
  const poster = videoPoster(asset.src, asset.poster);
  const playAutomatically = ambient && !reduceMotion;

  return (
    <div
      className={cn("relative overflow-hidden bg-ink-3", className)}
      style={{ aspectRatio: String(ratio) }}
    >
      <video
        className="absolute inset-0 h-full w-full object-cover"
        poster={poster || undefined}
        controls={!playAutomatically}
        autoPlay={playAutomatically}
        muted={ambient}
        loop={ambient}
        playsInline
        preload={playAutomatically ? "auto" : "metadata"}
        aria-label={asset.alt}
      >
        {sources.map((source, index) => (
          <source
            key={source.type}
            src={source.src}
            type={source.type}
            onError={index === sources.length - 1 ? () => setFailed(true) : undefined}
          />
        ))}
      </video>
    </div>
  );
}
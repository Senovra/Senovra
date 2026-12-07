"use client";

import { useSyncExternalStore } from "react";

const EVENT = "senovra:ready";

function subscribe(onChange: () => void): () => void {
  window.addEventListener(EVENT, onChange);
  return () => window.removeEventListener(EVENT, onChange);
}

function snapshot(): boolean {
  return document.documentElement.dataset.ready === "true";
}

/** True once the loader has lifted (or was skipped). Hero animations wait for it. */
export function useSiteReady(): boolean {
  return useSyncExternalStore(subscribe, snapshot, () => false);
}

/** Called by the loader (and by a safety timer) to release waiting animations. */
export function markSiteReady(): void {
  if (typeof document === "undefined") return;
  if (document.documentElement.dataset.ready === "true") return;
  document.documentElement.dataset.ready = "true";
  window.dispatchEvent(new Event(EVENT));
}
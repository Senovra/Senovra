"use client";

import { useCallback, useSyncExternalStore } from "react";

const listeners = new Set<() => void>();

function subscribe(onChange: () => void): () => void {
  listeners.add(onChange);
  return () => {
    listeners.delete(onChange);
  };
}

function read(key: string): boolean {
  try {
    return window.sessionStorage.getItem(key) === "1";
  } catch {
    return false; // storage blocked: behave as "not seen"
  }
}

/**
 * A yes/no flag remembered for the current browser session.
 * Used so the loader plays once per visit, not on every page.
 */
export function useSessionFlag(key: string): { value: boolean; set: () => void } {
  const value = useSyncExternalStore(
    subscribe,
    () => read(key),
    () => false,
  );

  const set = useCallback(() => {
    try {
      window.sessionStorage.setItem(key, "1");
    } catch {
      /* storage blocked: ignore */
    }
    listeners.forEach((listener) => listener());
  }, [key]);

  return { value, set };
}
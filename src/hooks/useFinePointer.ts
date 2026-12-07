"use client";

import { useMediaQuery } from "@/hooks/useMediaQuery";

/** True on devices with a real mouse; false on touch screens. */
export function useFinePointer(): boolean {
  return useMediaQuery("(hover: hover) and (pointer: fine)");
}
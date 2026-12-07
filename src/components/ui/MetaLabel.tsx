import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface MetaLabelProps {
  children: ReactNode;
  className?: string;
  /** Adds a small accent dot before the text. */
  dot?: boolean;
}

/** Small monospaced "spec sheet" label. */
export function MetaLabel({ children, className, dot = false }: MetaLabelProps) {
  return (
    <span className={cn("meta inline-flex items-center gap-2.5", className)}>
      {dot && <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-accent" />}
      {children}
    </span>
  );
}
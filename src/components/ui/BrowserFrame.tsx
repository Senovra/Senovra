import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface BrowserFrameProps {
  /** Text shown in the address pill, e.g. the project name. */
  label: string;
  children: ReactNode;
  /** Fill the height of the parent (for panels that have a fixed height). */
  fill?: boolean;
  /** Slimmer bar for small thumbnails. */
  compact?: boolean;
  className?: string;
}

function GlobeIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-3 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" />
      <line x1="2" y1="12" x2="22" y2="12" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  );
}

/** A glass browser window around a screenshot: three dots and a small address pill. */
export function BrowserFrame({ label, children, fill = false, compact = false, className }: BrowserFrameProps) {
  return (
    <div
      className={cn(
        "glass gradient-border min-w-0",
        compact ? "rounded-2xl p-1" : "rounded-3xl p-1.5",
        fill && "h-full",
        className,
      )}
    >
      <div
        className={cn(
          "flex min-w-0 flex-col overflow-hidden border border-white/10 bg-ink/50",
          compact ? "rounded-xl" : "rounded-[1.25rem]",
          fill && "h-full",
        )}
      >
        <div
          aria-hidden="true"
          className={cn(
            "flex min-w-0 items-center gap-3 overflow-hidden border-b border-white/10 bg-white/[0.04]",
            compact ? "px-3 py-2" : "px-4 py-2.5",
          )}
        >
          <span className="flex shrink-0 gap-1.5">
            <span className="size-2 rounded-full bg-rose/80" />
            <span className="size-2 rounded-full bg-gold/80" />
            <span className="size-2 rounded-full bg-teal/80" />
          </span>
          <span className="mx-auto flex min-w-0 max-w-[70%] items-center gap-2 overflow-hidden rounded-full bg-white/[0.06] px-3 py-1 font-mono text-[0.62rem] uppercase tracking-[0.12em] text-mute">
            <GlobeIcon />
            <span className="min-w-0 truncate">{label}</span>
          </span>
          <span className="w-9 shrink-0" />
        </div>

        <div className={cn("min-w-0", fill && "min-h-0 flex-1")}>{children}</div>
      </div>
    </div>
  );
}
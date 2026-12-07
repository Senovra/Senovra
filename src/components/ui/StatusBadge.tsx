import type { ProjectStatus, StatusMeta } from "@/types";
import { cn } from "@/lib/utils";

export const STATUS_META: Record<ProjectStatus, StatusMeta> = {
  "in-development": { label: "In development", tone: "building" },
  delivered: { label: "Delivered", tone: "live" },
  "delivered-maintained": { label: "Delivered · In maintenance", tone: "maintained" },
};

const DOT_TONE: Record<StatusMeta["tone"], string> = {
  live: "bg-status-live",
  building: "bg-status-build animate-pulse",
  maintained: "bg-accent",
};

export function StatusBadge({ status, className }: { status: ProjectStatus; className?: string }) {
  const meta = STATUS_META[status];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2.5 rounded-full border border-line-strong px-3.5 py-1.5 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-paper",
        className,
      )}
    >
      <span aria-hidden="true" className={cn("size-1.5 rounded-full", DOT_TONE[meta.tone])} />
      {meta.label}
    </span>
  );
}
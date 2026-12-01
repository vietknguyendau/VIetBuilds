import type { ProjectStatus } from "@/content/types";
import { cn } from "@/lib/utils";

/**
 * One honest status label per project. Live gets the accent; everything else stays quiet,
 * so nothing in progress is dressed up as finished.
 */
export function StatusBadge({ status, className }: { status: Exclude<ProjectStatus, "">; className?: string }) {
  const live = status === "Live" || status === "Active pilot";
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[0.8125rem] font-medium",
        live ? "bg-signal-fill/15 text-signal" : "bg-tile-2 text-ink-2",
        className,
      )}
    >
      <span className={cn("size-1.5 rounded-full", live ? "bg-signal-fill" : "bg-ink-3")} aria-hidden="true" />
      {status}
    </span>
  );
}

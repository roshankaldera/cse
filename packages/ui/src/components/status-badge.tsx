import * as React from "react";
import type { StatusTone } from "@pbss/types";
import { toneFor } from "@pbss/lib";
import { cn } from "../lib/utils";

const TONE_CLASS: Record<StatusTone, string> = {
  neutral: "bg-muted text-muted-foreground ring-border",
  info: "bg-info-subtle text-info-foreground ring-info/20",
  success: "bg-success-subtle text-success-foreground ring-success/20",
  warning: "bg-warning-subtle text-warning-foreground ring-warning/20",
  danger: "bg-destructive/10 text-destructive ring-destructive/20",
  pending: "bg-pending-subtle text-foreground/70 ring-border",
};

const DOT_CLASS: Record<StatusTone, string> = {
  neutral: "bg-muted-foreground",
  info: "bg-info",
  success: "bg-success",
  warning: "bg-warning",
  danger: "bg-destructive",
  pending: "bg-muted-foreground",
};

export interface StatusBadgeProps extends React.ComponentProps<"span"> {
  /** A domain status string (looked up in the shared tone map) … */
  status?: string;
  /** … or an explicit tone. */
  tone?: StatusTone;
  /** Show the leading status dot. */
  dot?: boolean;
}

/**
 * Consistent status pill. Pass a domain `status` string and the tone is
 * resolved from the single source of truth in `@pbss/lib`.
 */
function StatusBadge({
  status,
  tone,
  dot = true,
  className,
  children,
  ...props
}: StatusBadgeProps) {
  const resolved: StatusTone = tone ?? (status ? toneFor(status) : "neutral");
  return (
    <span
      data-slot="status-badge"
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset whitespace-nowrap",
        TONE_CLASS[resolved],
        className,
      )}
      {...props}
    >
      {dot && (
        <span
          className={cn("size-1.5 rounded-full", DOT_CLASS[resolved])}
          aria-hidden
        />
      )}
      {children ?? status}
    </span>
  );
}

export { StatusBadge, TONE_CLASS };

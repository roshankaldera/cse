import * as React from "react";
import type { LucideIcon } from "lucide-react";
import { cn } from "../lib/utils";

export interface TimelineItem {
  id: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  timestamp?: string;
  icon?: LucideIcon;
  tone?: "default" | "primary" | "success" | "warning" | "danger";
}

const DOT_TONE: Record<NonNullable<TimelineItem["tone"]>, string> = {
  default: "bg-card border-border text-muted-foreground",
  primary: "bg-primary/10 border-primary text-primary",
  success: "bg-success-subtle border-success text-success-foreground",
  warning: "bg-warning-subtle border-warning text-warning-foreground",
  danger: "bg-destructive/10 border-destructive text-destructive",
};

function Timeline({
  items,
  className,
  ...props
}: { items: TimelineItem[] } & React.ComponentProps<"ul">) {
  return (
    <ul className={cn("space-y-0", className)} {...props}>
      {items.map((item, i) => {
        const Icon = item.icon;
        const isLast = i === items.length - 1;
        return (
          <li key={item.id} className="relative flex gap-4 pb-6 last:pb-0">
            {!isLast && (
              <span
                className="absolute left-[15px] top-8 bottom-0 w-px bg-border"
                aria-hidden
              />
            )}
            <span
              className={cn(
                "z-10 flex size-8 shrink-0 items-center justify-center rounded-full border-2",
                DOT_TONE[item.tone ?? "default"],
              )}
            >
              {Icon ? <Icon className="size-4" /> : <span className="size-2 rounded-full bg-current" />}
            </span>
            <div className="flex-1 pt-1">
              <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                <p className="text-sm font-medium text-foreground">
                  {item.title}
                </p>
                {item.timestamp && (
                  <span className="text-xs text-muted-foreground">
                    {item.timestamp}
                  </span>
                )}
              </div>
              {item.description && (
                <p className="mt-0.5 text-sm text-muted-foreground">
                  {item.description}
                </p>
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );
}

export { Timeline };

import * as React from "react";
import { Check, X } from "lucide-react";
import type { TrackerStep } from "@pbss/types";
import { cn } from "../lib/utils";

export interface StatusTrackerProps extends React.ComponentProps<"ol"> {
  steps: TrackerStep[];
  orientation?: "horizontal" | "vertical";
}

/** Horizontal/vertical step progress bar for payment & order lifecycles. */
function StatusTracker({
  steps,
  orientation = "horizontal",
  className,
  ...props
}: StatusTrackerProps) {
  return (
    <ol
      data-slot="status-tracker"
      className={cn(
        orientation === "horizontal"
          ? "flex w-full items-center"
          : "flex flex-col gap-0",
        className,
      )}
      {...props}
    >
      {steps.map((step, i) => {
        const isLast = i === steps.length - 1;
        const done = step.state === "complete";
        const current = step.state === "current";
        const error = step.state === "error";
        return (
          <li
            key={step.key}
            className={cn(
              orientation === "horizontal"
                ? "flex flex-1 items-center last:flex-none"
                : "flex gap-3",
            )}
          >
            <div
              className={cn(
                "flex items-center",
                orientation === "vertical" && "flex-col",
              )}
            >
              <span
                className={cn(
                  "flex size-8 shrink-0 items-center justify-center rounded-full border-2 text-xs font-semibold transition-colors",
                  done && "border-primary bg-primary text-primary-foreground",
                  current &&
                    "border-primary bg-primary/10 text-primary ring-4 ring-primary/10",
                  error &&
                    "border-destructive bg-destructive text-destructive-foreground",
                  step.state === "upcoming" &&
                    "border-border bg-card text-muted-foreground",
                  step.state === "skipped" &&
                    "border-dashed border-border bg-card text-muted-foreground",
                )}
              >
                {done ? (
                  <Check className="size-4" />
                ) : error ? (
                  <X className="size-4" />
                ) : (
                  i + 1
                )}
              </span>
              {orientation === "vertical" && !isLast && (
                <span
                  className={cn(
                    "my-1 w-0.5 flex-1 min-h-8",
                    done ? "bg-primary" : "bg-border",
                  )}
                />
              )}
            </div>

            <div
              className={cn(
                orientation === "horizontal"
                  ? "ml-3"
                  : "pb-6 pt-1.5",
              )}
            >
              <p
                className={cn(
                  "text-sm font-medium leading-tight",
                  (done || current || error)
                    ? "text-foreground"
                    : "text-muted-foreground",
                )}
              >
                {step.label}
              </p>
              {step.timestamp && (
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {step.timestamp}
                </p>
              )}
            </div>

            {orientation === "horizontal" && !isLast && (
              <span
                className={cn(
                  "mx-2 h-0.5 flex-1 rounded-full",
                  done ? "bg-primary" : "bg-border",
                )}
              />
            )}
          </li>
        );
      })}
    </ol>
  );
}

export { StatusTracker };

"use client";

import * as React from "react";
import { Clock } from "lucide-react";
import { cn } from "../lib/utils";

function diff(target: number) {
  const ms = Math.max(0, target - Date.now());
  const days = Math.floor(ms / 86_400_000);
  const hours = Math.floor((ms % 86_400_000) / 3_600_000);
  const minutes = Math.floor((ms % 3_600_000) / 60_000);
  const seconds = Math.floor((ms % 60_000) / 1000);
  return { ms, days, hours, minutes, seconds };
}

export interface CountdownTimerProps {
  /** Deadline as an ISO string or Date. */
  deadline: string | Date;
  className?: string;
  /** Compact single-line variant for table cells. */
  compact?: boolean;
}

/** Live countdown to an RFx submission deadline. */
function CountdownTimer({ deadline, className, compact }: CountdownTimerProps) {
  const target = React.useMemo(
    () => new Date(deadline).getTime(),
    [deadline],
  );
  const [t, setT] = React.useState(() => diff(target));

  React.useEffect(() => {
    setT(diff(target));
    const id = setInterval(() => setT(diff(target)), 1000);
    return () => clearInterval(id);
  }, [target]);

  const expired = t.ms === 0;
  const urgent = !expired && t.ms < 86_400_000; // < 24h

  if (compact) {
    return (
      <span
        className={cn(
          "inline-flex items-center gap-1.5 text-sm tabular-nums",
          expired
            ? "text-muted-foreground"
            : urgent
              ? "text-destructive font-medium"
              : "text-foreground",
          className,
        )}
      >
        <Clock className="size-3.5" />
        {expired
          ? "Closed"
          : t.days > 0
            ? `${t.days}d ${t.hours}h`
            : `${t.hours}h ${t.minutes}m`}
      </span>
    );
  }

  const cells: { label: string; value: number }[] = [
    { label: "Days", value: t.days },
    { label: "Hours", value: t.hours },
    { label: "Minutes", value: t.minutes },
    { label: "Seconds", value: t.seconds },
  ];

  return (
    <div className={cn("flex items-center gap-2", className)}>
      {expired ? (
        <span className="text-sm font-medium text-muted-foreground">
          Submission closed
        </span>
      ) : (
        cells.map((c, i) => (
          <React.Fragment key={c.label}>
            <div
              className={cn(
                "flex min-w-14 flex-col items-center rounded-lg border border-border bg-card px-2 py-1.5",
                urgent && "border-destructive/30",
              )}
            >
              <span
                className={cn(
                  "text-lg font-semibold tabular-nums leading-none",
                  urgent ? "text-destructive" : "text-foreground",
                )}
              >
                {String(c.value).padStart(2, "0")}
              </span>
              <span className="mt-1 text-[10px] uppercase tracking-wide text-muted-foreground">
                {c.label}
              </span>
            </div>
            {i < cells.length - 1 && (
              <span className="text-muted-foreground">:</span>
            )}
          </React.Fragment>
        ))
      )}
    </div>
  );
}

export { CountdownTimer };

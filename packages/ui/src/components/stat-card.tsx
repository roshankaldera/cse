import * as React from "react";
import { ArrowDownRight, ArrowUpRight, Minus, type LucideIcon } from "lucide-react";
import type { Trend } from "@pbss/types";
import { cn } from "../lib/utils";
import { Card } from "./card";

export interface StatCardProps extends React.ComponentProps<typeof Card> {
  label: string;
  value: string;
  icon?: LucideIcon;
  hint?: string;
  delta?: { value: string; trend: Trend };
}

const TREND_STYLE: Record<Trend, { className: string; Icon: LucideIcon }> = {
  up: { className: "text-success", Icon: ArrowUpRight },
  down: { className: "text-destructive", Icon: ArrowDownRight },
  flat: { className: "text-muted-foreground", Icon: Minus },
};

function StatCard({
  label,
  value,
  icon: Icon,
  hint,
  delta,
  className,
  ...props
}: StatCardProps) {
  const trend = delta ? TREND_STYLE[delta.trend] : null;
  return (
    <Card className={cn("p-5", className)} {...props}>
      <div className="flex items-start justify-between gap-3">
        <p className="text-sm font-medium text-muted-foreground">{label}</p>
        {Icon && (
          <span className="flex size-9 items-center justify-center rounded-lg bg-accent text-accent-foreground">
            <Icon className="size-4.5" />
          </span>
        )}
      </div>
      <div className="mt-3 flex items-end gap-2">
        <span className="text-2xl font-semibold tracking-tight tabular-nums">
          {value}
        </span>
        {trend && delta && (
          <span
            className={cn(
              "mb-1 inline-flex items-center gap-0.5 text-xs font-medium",
              trend.className,
            )}
          >
            <trend.Icon className="size-3.5" />
            {delta.value}
          </span>
        )}
      </div>
      {hint && <p className="mt-1 text-xs text-muted-foreground">{hint}</p>}
    </Card>
  );
}

export { StatCard };

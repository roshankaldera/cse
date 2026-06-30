"use client";

import * as React from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { TimeSeriesPoint } from "@pbss/types";
import { formatMoney, formatNumber } from "@pbss/lib";
import { cn } from "../lib/utils";

/** Serializable formatter spec — safe to pass from Server Components (a function
 *  prop cannot cross the server→client boundary). */
export type ValueFormat = "money" | "number";

function resolveFormatter(
  fn: ((v: number) => string) | undefined,
  spec: ValueFormat | undefined,
): ((v: number) => string) | undefined {
  if (fn) return fn;
  if (spec === "money") return (v) => formatMoney(v);
  if (spec === "number") return (v) => formatNumber(v);
  return undefined;
}

const SERIES = [
  "var(--color-chart-1)",
  "var(--color-chart-2)",
  "var(--color-chart-3)",
  "var(--color-chart-4)",
  "var(--color-chart-5)",
];

const axisProps = {
  stroke: "var(--color-muted-foreground)",
  fontSize: 12,
  tickLine: false,
  axisLine: false,
} as const;

interface TooltipPayloadEntry {
  name?: string | number;
  value?: string | number;
  color?: string;
}

function ChartTooltip({
  active,
  payload,
  label,
  formatter,
}: {
  active?: boolean;
  payload?: TooltipPayloadEntry[];
  label?: string | number;
  formatter?: (v: number) => string;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg border border-border bg-popover px-3 py-2 text-xs shadow-raised">
      {label !== undefined && (
        <p className="mb-1 font-medium text-popover-foreground">{label}</p>
      )}
      {payload.map((entry, i) => (
        <div key={i} className="flex items-center gap-2 text-muted-foreground">
          <span
            className="size-2 rounded-full"
            style={{ background: entry.color }}
          />
          <span className="capitalize">{entry.name}</span>
          <span className="ml-auto font-medium text-popover-foreground tabular-nums">
            {typeof entry.value === "number" && formatter
              ? formatter(entry.value)
              : entry.value}
          </span>
        </div>
      ))}
    </div>
  );
}

export interface SeriesChartProps {
  data: TimeSeriesPoint[];
  height?: number;
  className?: string;
  /** Client-only: a custom formatter function. */
  valueFormatter?: (v: number) => string;
  /** Server-safe: a named format ("money" | "number"). */
  valueFormat?: ValueFormat;
}

export function AreaTrend({
  data,
  height = 240,
  className,
  valueFormatter,
  valueFormat,
}: SeriesChartProps) {
  const fmt = resolveFormatter(valueFormatter, valueFormat);
  return (
    <div className={cn("w-full", className)} style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ left: 4, right: 8, top: 8, bottom: 0 }}>
          <defs>
            <linearGradient id="area-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--color-chart-1)" stopOpacity={0.3} />
              <stop offset="100%" stopColor="var(--color-chart-1)" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid
            strokeDasharray="3 3"
            vertical={false}
            stroke="var(--color-border)"
          />
          <XAxis dataKey="label" {...axisProps} />
          <YAxis {...axisProps} width={48} />
          <Tooltip
            content={<ChartTooltip formatter={fmt} />}
            cursor={{ stroke: "var(--color-border)" }}
          />
          <Area
            type="monotone"
            dataKey="value"
            stroke="var(--color-chart-1)"
            strokeWidth={2}
            fill="url(#area-fill)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export function BarTrend({
  data,
  height = 240,
  className,
  valueFormatter,
  valueFormat,
}: SeriesChartProps) {
  const fmt = resolveFormatter(valueFormatter, valueFormat);
  return (
    <div className={cn("w-full", className)} style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ left: 4, right: 8, top: 8, bottom: 0 }}>
          <CartesianGrid
            strokeDasharray="3 3"
            vertical={false}
            stroke="var(--color-border)"
          />
          <XAxis dataKey="label" {...axisProps} />
          <YAxis {...axisProps} width={48} />
          <Tooltip
            content={<ChartTooltip formatter={fmt} />}
            cursor={{ fill: "var(--color-muted)", opacity: 0.4 }}
          />
          <Bar dataKey="value" fill="var(--color-chart-1)" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export interface DonutDatum {
  label: string;
  value: number;
}

export function DonutChart({
  data,
  height = 240,
  className,
  valueFormatter,
  valueFormat,
}: {
  data: DonutDatum[];
  height?: number;
  className?: string;
  valueFormatter?: (v: number) => string;
  valueFormat?: ValueFormat;
}) {
  const fmt = resolveFormatter(valueFormatter, valueFormat);
  return (
    <div className={cn("w-full", className)} style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="label"
            innerRadius="58%"
            outerRadius="82%"
            paddingAngle={2}
            stroke="var(--color-card)"
            strokeWidth={2}
          >
            {data.map((_, i) => (
              <Cell key={i} fill={SERIES[i % SERIES.length]} />
            ))}
          </Pie>
          <Tooltip content={<ChartTooltip formatter={fmt} />} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

export { SERIES as CHART_SERIES };

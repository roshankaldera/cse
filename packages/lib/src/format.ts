import { format, formatDistanceToNow, parseISO } from "date-fns";
import type { ISODate, Money } from "@pbss/types";

const lkr = new Intl.NumberFormat("en-LK", {
  style: "currency",
  currency: "LKR",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const plainNumber = new Intl.NumberFormat("en-LK");

/** "LKR 1,200,000.00" — accepts a Money object or a raw LKR amount. */
export function formatMoney(value: Money | number): string {
  const amount = typeof value === "number" ? value : value.amount;
  return lkr.format(amount).replace("LKR", "LKR ").replace(/\s+/g, " ").trim();
}

export function formatNumber(value: number): string {
  return plainNumber.format(value);
}

export function formatPercent(rate: number): string {
  return `${(rate * 100).toFixed(rate * 100 % 1 === 0 ? 0 : 1)}%`;
}

function toDate(value: ISODate | Date): Date {
  return value instanceof Date ? value : parseISO(value);
}

/** "15 Jun 2026" */
export function formatDate(value: ISODate | Date): string {
  return format(toDate(value), "dd MMM yyyy");
}

/** "15 Jun 2026, 09:30" */
export function formatDateTime(value: ISODate | Date): string {
  return format(toDate(value), "dd MMM yyyy, HH:mm");
}

/** "3 days ago" — uses a fixed clock so the demo is deterministic. */
export function formatRelative(value: ISODate | Date): string {
  return `${formatDistanceToNow(toDate(value))} ago`;
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(0)} KB`;
  return `${(kb / 1024).toFixed(1)} MB`;
}

export function initials(name: string): string {
  return name
    .replace(/\(.*?\)/g, "")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");
}

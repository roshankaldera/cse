/** Shared primitives and cross-cutting domain types used by both portals. */

/** ISO-8601 date or datetime string, e.g. "2026-06-15" or "2026-06-15T09:30:00Z". */
export type ISODate = string;

/** Monetary amount. The prototype operates exclusively in LKR. */
export interface Money {
  amount: number;
  currency: "LKR";
}

export type Trend = "up" | "down" | "flat";

/** Generic, color-coded status tone consumed by the StatusBadge component. */
export type StatusTone =
  | "neutral"
  | "info"
  | "success"
  | "warning"
  | "danger"
  | "pending";

export interface FileAttachment {
  id: string;
  name: string;
  /** Bytes. */
  size: number;
  mimeType: "application/pdf" | "image/jpeg" | "image/png" | "text/plain";
  uploadedAt: ISODate;
}

export interface AppNotification {
  id: string;
  title: string;
  description: string;
  createdAt: ISODate;
  read: boolean;
  category: "po" | "rfq" | "invoice" | "payment" | "quotation" | "order" | "ticket" | "system";
  href?: string;
}

export interface ActivityEvent {
  id: string;
  actor: string;
  action: string;
  target: string;
  timestamp: ISODate;
}

/** A single step in a horizontal status tracker (payment / order lifecycle). */
export interface TrackerStep {
  key: string;
  label: string;
  state: "complete" | "current" | "upcoming" | "skipped" | "error";
  timestamp?: ISODate;
}

export interface KpiStat {
  id: string;
  label: string;
  value: string;
  hint?: string;
  delta?: { value: string; trend: Trend };
}

export interface TimeSeriesPoint {
  label: string;
  value: number;
}

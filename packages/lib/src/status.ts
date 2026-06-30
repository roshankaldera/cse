import type { StatusTone } from "@pbss/types";

/**
 * Single source of truth mapping every domain status string to a visual tone.
 * StatusBadge / StatusTracker read from here so colors stay consistent across
 * both portals.
 */
export const STATUS_TONES: Record<string, StatusTone> = {
  // Vendor
  "Pending Onboarding": "pending",
  Active: "success",
  Suspended: "danger",

  // Purchase order
  Open: "info",
  "Partially Received": "warning",
  Closed: "neutral",
  Cancelled: "danger",

  // RFx
  Invited: "info",
  "Draft Saved": "pending",
  Submitted: "success",
  Awarded: "success",

  // Payment / supplier invoice
  "Pending Approval": "pending",
  Approved: "info",
  Paid: "success",
  Rejected: "danger",

  // Sales quotation
  "Pending Review": "pending",
  Expired: "neutral",

  // Sales order
  Ordered: "info",
  "In Progress": "warning",
  Dispatched: "info",
  Delivered: "success",

  // Support ticket
  Assigned: "info",
  "Pending Customer Action": "warning",
  Resolved: "success",

  // Advance payment
  "Awaiting Acknowledgement": "pending",
  Acknowledged: "info",
  "Proof Submitted": "warning",
  Confirmed: "success",
};

export function toneFor(status: string): StatusTone {
  return STATUS_TONES[status] ?? "neutral";
}

/** Priority tones for support tickets. */
export const PRIORITY_TONES: Record<string, StatusTone> = {
  Low: "neutral",
  Medium: "info",
  High: "warning",
  Critical: "danger",
};

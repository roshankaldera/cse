import type { ActivityEvent } from "@pbss/types";

export const supplierActivity: ActivityEvent[] = [
  {
    id: "act-sup-001",
    actor: "Nadeesha Fernando",
    action: "submitted invoice",
    target: "INV-CL-9982 against PO-2026-00842",
    timestamp: "2026-06-25T11:20:00Z",
  },
  {
    id: "act-sup-002",
    actor: "Chaminda Perera",
    action: "saved a draft quotation for",
    target: "RFQ-2026-0138 — Annual Office Stationery Supply",
    timestamp: "2026-06-24T15:42:00Z",
  },
  {
    id: "act-sup-003",
    actor: "CSE Procurement",
    action: "issued",
    target: "PO-2026-00861 — Office Relocation Service",
    timestamp: "2026-06-26T09:12:00Z",
  },
  {
    id: "act-sup-004",
    actor: "CSE Accounts Payable",
    action: "released payment for",
    target: "INV-CL-9920 (LKR 653,200.00)",
    timestamp: "2026-06-24T11:00:00Z",
  },
  {
    id: "act-sup-005",
    actor: "Dilshan Jayawardena",
    action: "updated the primary banking details on",
    target: "the supplier profile",
    timestamp: "2026-06-19T10:05:00Z",
  },
  {
    id: "act-sup-006",
    actor: "Chaminda Perera",
    action: "submitted a quotation for",
    target: "RFQ-2026-0125 — Document Archival & Logistics",
    timestamp: "2026-06-01T16:08:00Z",
  },
];

export const customerActivity: ActivityEvent[] = [
  {
    id: "act-cus-001",
    actor: "Sanjaya Bandara",
    action: "approved",
    target: "quotation SQ-2026-0108 — Disclosure Portal Premium Tier",
    timestamp: "2026-06-10T10:30:00Z",
  },
  {
    id: "act-cus-002",
    actor: "Sanjaya Bandara",
    action: "raised support ticket",
    target: "TC-CSE-9941 — disclosure upload API issue",
    timestamp: "2026-06-24T08:30:00Z",
  },
  {
    id: "act-cus-003",
    actor: "CSE Service Delivery",
    action: "dispatched",
    target: "order SO-2026-0220 — Real-Time Market Data Feed",
    timestamp: "2026-06-16T13:25:00Z",
  },
  {
    id: "act-cus-004",
    actor: "Sanjaya Bandara",
    action: "submitted payment proof for",
    target: "advance request APR-2026-002 (LKR 270,000.00)",
    timestamp: "2026-06-02T14:25:00Z",
  },
  {
    id: "act-cus-005",
    actor: "CSE Finance",
    action: "confirmed payment receipt for",
    target: "invoice INV-2026-0318",
    timestamp: "2026-06-12T09:40:00Z",
  },
  {
    id: "act-cus-006",
    actor: "Sanjaya Bandara",
    action: "acknowledged",
    target: "advance payment request APR-2026-003",
    timestamp: "2026-06-10T08:40:00Z",
  },
];

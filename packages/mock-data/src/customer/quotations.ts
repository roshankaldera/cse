import type { Money, SalesQuotation, SalesQuotationLine } from "@pbss/types";

const VAT = 0.15;
const lkr = (amount: number): Money => ({ amount, currency: "LKR" });

function line(
  id: string,
  description: string,
  quantity: number,
  unitPrice: number,
): SalesQuotationLine {
  return {
    id,
    description,
    quantity,
    unitPrice,
    taxRate: VAT,
    lineTotal: quantity * unitPrice * (1 + VAT),
  };
}

function quotation(
  partial: Omit<SalesQuotation, "subtotal" | "tax" | "total">,
): SalesQuotation {
  const subtotal = partial.lines.reduce((s, l) => s + l.quantity * l.unitPrice, 0);
  const tax = subtotal * VAT;
  return {
    ...partial,
    subtotal: lkr(subtotal),
    tax: lkr(tax),
    total: lkr(subtotal + tax),
  };
}

export const salesQuotations: SalesQuotation[] = [
  quotation({
    id: "sq-2026-0115",
    number: "SQ-2026-0115",
    date: "2026-06-18",
    validUntil: "2026-07-10",
    service: "Annual Corporate Data Feed Subscription",
    status: "Pending Review",
    lines: [
      line("sql-0115-1", "Real-Time Market Data Feed (Level 2) — annual licence", 1, 1043478.26),
      line("sql-0115-2", "Redundant Failover Connection", 1, 156521.74),
    ],
  }),
  quotation({
    id: "sq-2026-0108",
    number: "SQ-2026-0108",
    date: "2026-06-02",
    validUntil: "2026-06-25",
    service: "Corporate Disclosure Portal — Premium Tier",
    status: "Approved",
    decisionAt: "2026-06-10T10:30:00Z",
    lines: [
      line("sql-0108-1", "CSE Disclosure Portal Premium Licence (annual)", 1, 680000),
      line("sql-0108-2", "Priority Compliance Support", 1, 120000),
    ],
  }),
  quotation({
    id: "sq-2026-0102",
    number: "SQ-2026-0102",
    date: "2026-05-20",
    validUntil: "2026-06-15",
    service: "Listing Fee — Debenture Issue Advisory",
    status: "Approved",
    decisionAt: "2026-05-28T14:05:00Z",
    lines: [
      line("sql-0102-1", "Debenture Listing Advisory Service", 1, 1450000),
      line("sql-0102-2", "Document Vetting & Review", 1, 275000),
    ],
  }),
  quotation({
    id: "sq-2026-0097",
    number: "SQ-2026-0097",
    date: "2026-05-08",
    validUntil: "2026-05-30",
    service: "Investor Relations Microsite Development",
    status: "Rejected",
    decisionAt: "2026-05-19T09:15:00Z",
    rejectionReason:
      "Scope exceeds current budget allocation for FY2026; to be revisited in the next financial year.",
    lines: [
      line("sql-0097-1", "IR Microsite Design & Build", 1, 950000),
      line("sql-0097-2", "Annual Hosting & Maintenance", 1, 180000),
    ],
  }),
  quotation({
    id: "sq-2026-0089",
    number: "SQ-2026-0089",
    date: "2026-04-15",
    validUntil: "2026-05-05",
    service: "Annual Corporate Data Feed Subscription",
    status: "Expired",
    lines: [
      line("sql-0089-1", "Delayed Market Data Feed — annual licence", 1, 720000),
      line("sql-0089-2", "Historical Data Archive Access", 1, 145000),
    ],
  }),
  quotation({
    id: "sq-2026-0121",
    number: "SQ-2026-0121",
    date: "2026-06-24",
    validUntil: "2026-07-18",
    service: "ESG Reporting Platform Subscription",
    status: "Pending Review",
    lines: [
      line("sql-0121-1", "ESG Disclosure Platform Licence (annual)", 1, 540000),
      line("sql-0121-2", "Sustainability Data Onboarding", 1, 210000),
      line("sql-0121-3", "Analyst Training Workshop", 2, 85000),
    ],
  }),
  quotation({
    id: "sq-2026-0084",
    number: "SQ-2026-0084",
    date: "2026-03-28",
    validUntil: "2026-04-20",
    service: "Annual General Meeting Virtual Hosting",
    status: "Approved",
    decisionAt: "2026-04-05T11:40:00Z",
    lines: [
      line("sql-0084-1", "Virtual AGM Platform & Live Streaming", 1, 385000),
      line("sql-0084-2", "E-Voting Module", 1, 165000),
      line("sql-0084-3", "Technical Stewarding (event day)", 1, 95000),
    ],
  }),
  quotation({
    id: "sq-2026-0076",
    number: "SQ-2026-0076",
    date: "2026-03-10",
    validUntil: "2026-03-31",
    service: "Corporate Disclosure Portal — Standard Tier",
    status: "Expired",
    lines: [
      line("sql-0076-1", "CSE Disclosure Portal Standard Licence (annual)", 1, 320000),
    ],
  }),
  quotation({
    id: "sq-2026-0112",
    number: "SQ-2026-0112",
    date: "2026-06-12",
    validUntil: "2026-07-05",
    service: "API Integration for Automated Filing",
    status: "Pending Review",
    lines: [
      line("sql-0112-1", "Disclosure Filing API Integration (one-time)", 1, 875000),
      line("sql-0112-2", "Sandbox & UAT Environment", 1, 125000),
      line("sql-0112-3", "Annual API Support & SLA", 1, 240000),
    ],
  }),
  quotation({
    id: "sq-2026-0093",
    number: "SQ-2026-0093",
    date: "2026-04-30",
    validUntil: "2026-05-22",
    service: "Share Registry Data Reconciliation Service",
    status: "Rejected",
    decisionAt: "2026-05-12T16:20:00Z",
    rejectionReason: "Service to be retained with the existing registrar under current contract terms.",
    lines: [
      line("sql-0093-1", "Quarterly Registry Reconciliation", 4, 95000),
      line("sql-0093-2", "Exception Resolution Support", 1, 80000),
    ],
  }),
];

export function getSalesQuotation(id: string): SalesQuotation | undefined {
  return salesQuotations.find((q) => q.id === id);
}

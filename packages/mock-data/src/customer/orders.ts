import type { Money, SalesOrder, SalesOrderLine } from "@pbss/types";

const VAT = 0.15;
const lkr = (amount: number): Money => ({ amount, currency: "LKR" });

function line(
  id: string,
  description: string,
  quantity: number,
  unitPrice: number,
): SalesOrderLine {
  return { id, description, quantity, unitPrice, lineTotal: quantity * unitPrice };
}

/** Order total is the net line sum plus 15% VAT. */
function order(partial: Omit<SalesOrder, "total">): SalesOrder {
  const net = partial.lines.reduce((s, l) => s + l.lineTotal, 0);
  return { ...partial, total: lkr(net * (1 + VAT)) };
}

export const salesOrders: SalesOrder[] = [
  order({
    id: "so-2026-0241",
    number: "SO-2026-0241",
    date: "2026-06-11",
    estimatedDelivery: "2026-07-11",
    status: "Ordered",
    lines: [
      line("sol-0241-1", "CSE Disclosure Portal Premium Licence (annual)", 1, 680000),
      line("sol-0241-2", "Priority Compliance Support", 1, 120000),
    ],
  }),
  order({
    id: "so-2026-0233",
    number: "SO-2026-0233",
    date: "2026-06-01",
    estimatedDelivery: "2026-07-05",
    status: "In Progress",
    lines: [
      line("sol-0233-1", "Debenture Listing Advisory Service", 1, 1450000),
      line("sol-0233-2", "Document Vetting & Review", 1, 275000),
    ],
  }),
  order({
    id: "so-2026-0220",
    number: "SO-2026-0220",
    date: "2026-05-15",
    estimatedDelivery: "2026-06-15",
    status: "Dispatched",
    lines: [
      line("sol-0220-1", "Real-Time Market Data Feed (Level 2) — annual licence", 1, 1043478.26),
      line("sol-0220-2", "Redundant Failover Connection", 1, 156521.74),
    ],
  }),
  order({
    id: "so-2026-0205",
    number: "SO-2026-0205",
    date: "2026-04-08",
    estimatedDelivery: "2026-04-30",
    status: "Delivered",
    lines: [
      line("sol-0205-1", "Virtual AGM Platform & Live Streaming", 1, 385000),
      line("sol-0205-2", "E-Voting Module", 1, 165000),
      line("sol-0205-3", "Technical Stewarding (event day)", 1, 95000),
    ],
  }),
  order({
    id: "so-2026-0248",
    number: "SO-2026-0248",
    date: "2026-06-20",
    estimatedDelivery: "2026-07-22",
    status: "Ordered",
    lines: [
      line("sol-0248-1", "ESG Disclosure Platform Licence (annual)", 1, 540000),
      line("sol-0248-2", "Sustainability Data Onboarding", 1, 210000),
    ],
  }),
  order({
    id: "so-2026-0237",
    number: "SO-2026-0237",
    date: "2026-06-05",
    estimatedDelivery: "2026-07-08",
    status: "In Progress",
    lines: [
      line("sol-0237-1", "Disclosure Filing API Integration (one-time)", 1, 875000),
      line("sol-0237-2", "Sandbox & UAT Environment", 1, 125000),
    ],
  }),
  order({
    id: "so-2026-0212",
    number: "SO-2026-0212",
    date: "2026-04-22",
    estimatedDelivery: "2026-05-20",
    status: "Delivered",
    lines: [
      line("sol-0212-1", "Annual Report Typesetting & Design", 1, 420000),
      line("sol-0212-2", "Printed Copies (500 units)", 500, 850),
    ],
  }),
  order({
    id: "so-2026-0226",
    number: "SO-2026-0226",
    date: "2026-05-26",
    estimatedDelivery: "2026-06-26",
    status: "Dispatched",
    lines: [
      line("sol-0226-1", "Quarterly Earnings Webcast Hosting", 4, 110000),
    ],
  }),
  order({
    id: "so-2026-0198",
    number: "SO-2026-0198",
    date: "2026-03-18",
    estimatedDelivery: "2026-04-12",
    status: "Delivered",
    lines: [
      line("sol-0198-1", "Corporate Action Processing — Rights Issue", 1, 690000),
      line("sol-0198-2", "Shareholder Communication Mailing", 1, 145000),
    ],
  }),
  order({
    id: "so-2026-0252",
    number: "SO-2026-0252",
    date: "2026-06-26",
    estimatedDelivery: "2026-07-28",
    status: "Ordered",
    lines: [
      line("sol-0252-1", "Investor Relations Analytics Dashboard (annual)", 1, 360000),
      line("sol-0252-2", "Peer Benchmarking Module", 1, 140000),
    ],
  }),
];

export function getSalesOrder(id: string): SalesOrder | undefined {
  return salesOrders.find((o) => o.id === id);
}

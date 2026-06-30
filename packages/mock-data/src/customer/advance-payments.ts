import type { AdvancePayment, Money } from "@pbss/types";

const lkr = (amount: number): Money => ({ amount, currency: "LKR" });

export const advancePayments: AdvancePayment[] = [
  {
    id: "apr-2026-004",
    reference: "APR-2026-004",
    description: "Advance deposit — Debenture Listing Advisory engagement (SO-2026-0233)",
    requestedAmount: lkr(350000),
    requestedAt: "2026-06-22T09:00:00Z",
    status: "Awaiting Acknowledgement",
  },
  {
    id: "apr-2026-003",
    reference: "APR-2026-003",
    description: "Upfront payment — API Integration project mobilisation (SO-2026-0237)",
    requestedAmount: lkr(437500),
    requestedAt: "2026-06-08T10:15:00Z",
    status: "Acknowledged",
    acknowledgedAt: "2026-06-10T08:40:00Z",
  },
  {
    id: "apr-2026-002",
    reference: "APR-2026-002",
    description: "Deposit — ESG Reporting Platform onboarding (SO-2026-0248)",
    requestedAmount: lkr(270000),
    requestedAt: "2026-05-28T11:30:00Z",
    status: "Proof Submitted",
    acknowledgedAt: "2026-05-29T09:10:00Z",
    proof: {
      method: "Bank Transfer",
      transactionRef: "CEFT99824011293",
      paymentDate: "2026-06-02",
      file: {
        id: "file-apr-002",
        name: "bank_receipt_adv_270k.pdf",
        size: 198450,
        mimeType: "application/pdf",
        uploadedAt: "2026-06-02T14:25:00Z",
      },
    },
  },
  {
    id: "apr-2026-001",
    reference: "APR-2026-001",
    description: "Advance — Virtual AGM platform booking (SO-2026-0205)",
    requestedAmount: lkr(192500),
    requestedAt: "2026-04-02T09:45:00Z",
    status: "Confirmed",
    acknowledgedAt: "2026-04-03T10:00:00Z",
    proof: {
      method: "Bank Transfer",
      transactionRef: "SLIPS-2026-330817",
      paymentDate: "2026-04-05",
      file: {
        id: "file-apr-001",
        name: "bank_receipt_adv_192k.pdf",
        size: 176330,
        mimeType: "application/pdf",
        uploadedAt: "2026-04-05T13:10:00Z",
      },
    },
    confirmedAt: "2026-04-07T11:20:00Z",
  },
  {
    id: "apr-2026-005",
    reference: "APR-2026-005",
    description: "Deposit — Investor Relations Analytics Dashboard (SO-2026-0252)",
    requestedAmount: lkr(175000),
    requestedAt: "2026-06-26T15:00:00Z",
    status: "Awaiting Acknowledgement",
  },
  {
    id: "apr-2026-006",
    reference: "APR-2026-006",
    description: "Upfront payment — Corporate Action processing, Rights Issue (SO-2026-0198)",
    requestedAmount: lkr(241500),
    requestedAt: "2026-03-15T08:30:00Z",
    status: "Confirmed",
    acknowledgedAt: "2026-03-16T09:20:00Z",
    proof: {
      method: "Cheque",
      transactionRef: "CHQ-447120",
      paymentDate: "2026-03-19",
      file: {
        id: "file-apr-006",
        name: "cheque_receipt_adv_241k.pdf",
        size: 184900,
        mimeType: "application/pdf",
        uploadedAt: "2026-03-19T10:05:00Z",
      },
    },
    confirmedAt: "2026-03-24T14:40:00Z",
  },
];

export function getAdvancePayment(id: string): AdvancePayment | undefined {
  return advancePayments.find((a) => a.id === id);
}

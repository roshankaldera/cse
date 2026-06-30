/** Customer Portal domain (feature codes H.x). Listed-company self-service. */
import type { FileAttachment, ISODate, Money } from "./common";

/** OCRD-style customer master (a CSE-listed company). */
export interface Customer {
  code: string;
  companyName: string;
  /** Trading symbol / ticker, e.g. "AEL.N0000". */
  ticker: string;
  contactName: string;
  email: string;
  phone: string;
}

export type SalesQuotationStatus =
  | "Pending Review"
  | "Approved"
  | "Rejected"
  | "Expired";

export interface SalesQuotationLine {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
  taxRate: number;
  lineTotal: number;
}

/** OQUT-style sales quotation issued to the customer. */
export interface SalesQuotation {
  id: string;
  number: string;
  date: ISODate;
  validUntil: ISODate;
  service: string;
  status: SalesQuotationStatus;
  lines: SalesQuotationLine[];
  subtotal: Money;
  tax: Money;
  total: Money;
  decisionAt?: ISODate;
  rejectionReason?: string;
}

export type OrderStatus = "Ordered" | "In Progress" | "Dispatched" | "Delivered";

export interface SalesOrderLine {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
  lineTotal: number;
}

/** ORDR-style sales order. */
export interface SalesOrder {
  id: string;
  number: string;
  date: ISODate;
  estimatedDelivery: ISODate;
  status: OrderStatus;
  lines: SalesOrderLine[];
  total: Money;
}

export type CustomerInvoiceType = "Proforma Invoice" | "Tax Invoice";

/** OINV-style customer invoice / proforma. */
export interface CustomerInvoice {
  id: string;
  number: string;
  type: CustomerInvoiceType;
  postingDate: ISODate;
  dueDate: ISODate;
  totalBeforeTax: Money;
  tax: Money;
  balanceDue: Money;
  paid: boolean;
}

export type TicketStatus =
  | "Open"
  | "Assigned"
  | "Pending Customer Action"
  | "Resolved";

export type TicketType =
  | "Technical Support"
  | "Billing/Invoicing"
  | "Corporate Disclosures"
  | "Listing Compliance"
  | "Fee Disputes"
  | "Post-Project";

export type TicketPriority = "Low" | "Medium" | "High" | "Critical";

export interface TicketMessage {
  id: string;
  author: string;
  authorRole: "customer" | "agent";
  body: string;
  timestamp: ISODate;
}

export interface SupportTicket {
  id: string;
  subject: string;
  type: TicketType;
  priority: TicketPriority;
  status: TicketStatus;
  relatedProject?: string;
  createdAt: ISODate;
  updatedAt: ISODate;
  assignee?: string;
  messages: TicketMessage[];
  attachments: FileAttachment[];
}

export type AdvancePaymentStatus =
  | "Awaiting Acknowledgement"
  | "Acknowledged"
  | "Proof Submitted"
  | "Confirmed";

export type PaymentMethod =
  | "Bank Transfer"
  | "Credit Card"
  | "Cheque";

export interface AdvancePayment {
  id: string;
  reference: string;
  description: string;
  requestedAmount: Money;
  requestedAt: ISODate;
  status: AdvancePaymentStatus;
  acknowledgedAt?: ISODate;
  proof?: {
    method: PaymentMethod;
    transactionRef: string;
    paymentDate: ISODate;
    file: FileAttachment;
  };
  confirmedAt?: ISODate;
}

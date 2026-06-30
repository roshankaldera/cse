/** Supplier Portal domain (feature codes C12.x). Field shapes echo SAP B1 masters. */
import type { FileAttachment, ISODate, Money } from "./common";

/** OCRD-style supplier master. */
export interface Supplier {
  /** SAP B1 CardCode, e.g. "V10294". */
  code: string;
  legalName: string;
  foreignName?: string;
  brn: string;
  tin: string;
  vatNumber?: string;
  category: BusinessCategory;
  telephone1: string;
  telephone2?: string;
  mobile?: string;
  email: string;
  website?: string;
  status: VendorStatus;
  onboardedAt: ISODate;
}

export type VendorStatus = "Pending Onboarding" | "Active" | "Suspended";

export type BusinessCategory =
  | "IT Hardware"
  | "Software Services"
  | "Office Stationery"
  | "Consultation"
  | "Office Logistics & Transport"
  | "Facilities & Maintenance"
  | "Professional Services";

/** OCPR-style contact person. */
export interface SupplierContact {
  id: string;
  firstName: string;
  lastName: string;
  position: string;
  phone: string;
  email: string;
  isPrimary: boolean;
}

/** CRD1-style address. */
export interface SupplierAddress {
  id: string;
  type: "Bill-to" | "Ship-from" | "Pay-to";
  street: string;
  block?: string;
  city: string;
  zipCode: string;
  country: string;
}

/** ODBK/DSC1-style banking. */
export interface SupplierBanking {
  id: string;
  bankName: string;
  branchCode: string;
  accountNumber: string;
  accountName: string;
  isPrimary: boolean;
}

export interface OnboardingDocument {
  id: string;
  type:
    | "Business Registration Certificate"
    | "TIN / VAT Certificate"
    | "Form 20 / Form 40"
    | "Certification / License";
  file?: FileAttachment;
  expiryDate?: ISODate;
  required: boolean;
}

export type POStatus = "Open" | "Partially Received" | "Closed" | "Cancelled";

export interface PurchaseOrderLine {
  id: string;
  itemCode: string;
  description: string;
  quantity: number;
  uom: string;
  unitPrice: number;
  taxRate: number;
  /** quantity * unitPrice * (1 + taxRate). */
  lineTotal: number;
}

/** OPOR/POR1-style purchase order. */
export interface PurchaseOrder {
  id: string;
  number: string;
  date: ISODate;
  deliveryDueDate: ISODate;
  status: POStatus;
  buyerContact: string;
  shipToAddress: string;
  lines: PurchaseOrderLine[];
  subtotal: Money;
  tax: Money;
  total: Money;
}

export type RfxType = "RFQ" | "RFI" | "RFP";
export type RfxStatus = "Invited" | "Draft Saved" | "Submitted" | "Closed" | "Awarded";

export interface RfxLineRequest {
  id: string;
  itemCode: string;
  description: string;
  quantity: number;
  uom: string;
}

export interface RfxEvent {
  id: string;
  reference: string;
  type: RfxType;
  title: string;
  description: string;
  publishedAt: ISODate;
  closingAt: ISODate;
  status: RfxStatus;
  lines: RfxLineRequest[];
  category: string;
}

export interface QuotationLine {
  rfxLineId: string;
  unitPrice: number;
  lineTotal: number;
}

export interface Quotation {
  id: string;
  rfxId: string;
  lines: QuotationLine[];
  totalValue: Money;
  deliveryLeadTimeDays: number;
  validUntil: ISODate;
  remarks?: string;
  technicalProposal?: FileAttachment;
  commercialProposal?: FileAttachment;
  submittedAt?: ISODate;
}

export type PaymentStatus = "Pending Approval" | "Approved" | "Paid" | "Rejected";

/** OPCH/PCH1-style AP invoice submitted by the supplier. */
export interface SupplierInvoice {
  id: string;
  /** Vendor's own invoice number (NumAtCard). */
  supplierInvoiceNumber: string;
  poNumber: string;
  /** SAP A/P invoice ref assigned once accepted. */
  sapRef?: string;
  invoiceDate: ISODate;
  amount: Money;
  tax: Money;
  total: Money;
  status: PaymentStatus;
  paymentReference?: string;
  paymentDate?: ISODate;
  document?: FileAttachment;
}

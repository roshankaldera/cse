import type { Money, SupplierInvoice } from "@pbss/types";

const VAT = 0.15;
const lkr = (amount: number): Money => ({ amount, currency: "LKR" });

/** Construct an invoice deriving tax + total from a net amount at 15% VAT. */
function invoice(
  base: Omit<SupplierInvoice, "amount" | "tax" | "total"> & { net: number },
): SupplierInvoice {
  const { net, ...rest } = base;
  return {
    ...rest,
    amount: lkr(net),
    tax: lkr(net * VAT),
    total: lkr(net * (1 + VAT)),
  };
}

export const supplierInvoices: SupplierInvoice[] = [
  invoice({
    id: "sinv-cl-9982",
    supplierInvoiceNumber: "INV-CL-9982",
    poNumber: "PO-2026-00842",
    invoiceDate: "2026-06-25",
    net: 2787000,
    status: "Pending Approval",
    document: {
      id: "file-inv-9982",
      name: "cl_invoice_9982.pdf",
      size: 287340,
      mimeType: "application/pdf",
      uploadedAt: "2026-06-25T11:20:00Z",
    },
  }),
  invoice({
    id: "sinv-cl-9970",
    supplierInvoiceNumber: "INV-CL-9970",
    poNumber: "PO-2026-00798",
    sapRef: "AP-2026-04417",
    invoiceDate: "2026-06-12",
    net: 370000,
    status: "Approved",
    document: {
      id: "file-inv-9970",
      name: "cl_invoice_9970.pdf",
      size: 254110,
      mimeType: "application/pdf",
      uploadedAt: "2026-06-12T10:05:00Z",
    },
  }),
  invoice({
    id: "sinv-cl-9931",
    supplierInvoiceNumber: "INV-CL-9931",
    poNumber: "PO-2026-00731",
    sapRef: "AP-2026-04102",
    invoiceDate: "2026-05-02",
    net: 905400,
    status: "Paid",
    paymentReference: "CEFT-2026-558210",
    paymentDate: "2026-05-22",
    document: {
      id: "file-inv-9931",
      name: "cl_invoice_9931.pdf",
      size: 263770,
      mimeType: "application/pdf",
      uploadedAt: "2026-05-02T09:40:00Z",
    },
  }),
  invoice({
    id: "sinv-cl-9905",
    supplierInvoiceNumber: "INV-CL-9905",
    poNumber: "PO-2026-00689",
    invoiceDate: "2026-04-16",
    net: 477400,
    status: "Rejected",
    document: {
      id: "file-inv-9905",
      name: "cl_invoice_9905.pdf",
      size: 241200,
      mimeType: "application/pdf",
      uploadedAt: "2026-04-16T14:12:00Z",
    },
  }),
  invoice({
    id: "sinv-cl-9988",
    supplierInvoiceNumber: "INV-CL-9988",
    poNumber: "PO-2026-00855",
    invoiceDate: "2026-06-28",
    net: 6320000,
    status: "Pending Approval",
    document: {
      id: "file-inv-9988",
      name: "cl_invoice_9988.pdf",
      size: 312880,
      mimeType: "application/pdf",
      uploadedAt: "2026-06-28T16:35:00Z",
    },
  }),
  invoice({
    id: "sinv-cl-9961",
    supplierInvoiceNumber: "INV-CL-9961",
    poNumber: "PO-2026-00812",
    sapRef: "AP-2026-04388",
    invoiceDate: "2026-06-08",
    net: 1485000,
    status: "Approved",
    document: {
      id: "file-inv-9961",
      name: "cl_invoice_9961.pdf",
      size: 276540,
      mimeType: "application/pdf",
      uploadedAt: "2026-06-08T12:00:00Z",
    },
  }),
  invoice({
    id: "sinv-cl-9920",
    supplierInvoiceNumber: "INV-CL-9920",
    poNumber: "PO-2026-00770",
    sapRef: "AP-2026-04055",
    invoiceDate: "2026-06-04",
    net: 568000,
    status: "Paid",
    paymentReference: "SLIPS-2026-771044",
    paymentDate: "2026-06-24",
    document: {
      id: "file-inv-9920",
      name: "cl_invoice_9920.pdf",
      size: 248900,
      mimeType: "application/pdf",
      uploadedAt: "2026-06-04T09:15:00Z",
    },
  }),
  invoice({
    id: "sinv-cl-9912",
    supplierInvoiceNumber: "INV-CL-9912",
    poNumber: "PO-2026-00736",
    sapRef: "AP-2026-03981",
    invoiceDate: "2026-05-10",
    net: 4215000,
    status: "Paid",
    paymentReference: "CEFT-2026-540918",
    paymentDate: "2026-05-30",
    document: {
      id: "file-inv-9912",
      name: "cl_invoice_9912.pdf",
      size: 291040,
      mimeType: "application/pdf",
      uploadedAt: "2026-05-10T10:50:00Z",
    },
  }),
  invoice({
    id: "sinv-cl-9990",
    supplierInvoiceNumber: "INV-CL-9990",
    poNumber: "PO-2026-00824",
    invoiceDate: "2026-06-27",
    net: 825000,
    status: "Pending Approval",
    document: {
      id: "file-inv-9990",
      name: "cl_invoice_9990.pdf",
      size: 233110,
      mimeType: "application/pdf",
      uploadedAt: "2026-06-27T15:05:00Z",
    },
  }),
  invoice({
    id: "sinv-cl-9955",
    supplierInvoiceNumber: "INV-CL-9955",
    poNumber: "PO-2026-00788",
    sapRef: "AP-2026-04301",
    invoiceDate: "2026-06-09",
    net: 1500000,
    status: "Approved",
    document: {
      id: "file-inv-9955",
      name: "cl_invoice_9955.pdf",
      size: 284620,
      mimeType: "application/pdf",
      uploadedAt: "2026-06-09T11:42:00Z",
    },
  }),
  invoice({
    id: "sinv-cl-9898",
    supplierInvoiceNumber: "INV-CL-9898",
    poNumber: "PO-2026-00702",
    invoiceDate: "2026-04-08",
    net: 334000,
    status: "Rejected",
    document: {
      id: "file-inv-9898",
      name: "cl_invoice_9898.pdf",
      size: 219870,
      mimeType: "application/pdf",
      uploadedAt: "2026-04-08T13:25:00Z",
    },
  }),
  invoice({
    id: "sinv-cl-9876",
    supplierInvoiceNumber: "INV-CL-9876",
    poNumber: "PO-2026-00770",
    sapRef: "AP-2026-03840",
    invoiceDate: "2026-03-18",
    net: 142000,
    status: "Paid",
    paymentReference: "CHQ-008842",
    paymentDate: "2026-04-08",
    document: {
      id: "file-inv-9876",
      name: "cl_invoice_9876.pdf",
      size: 211450,
      mimeType: "application/pdf",
      uploadedAt: "2026-03-18T08:55:00Z",
    },
  }),
];

export function getSupplierInvoice(id: string): SupplierInvoice | undefined {
  return supplierInvoices.find((i) => i.id === id);
}

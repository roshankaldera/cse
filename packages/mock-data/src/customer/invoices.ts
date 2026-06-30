import type { CustomerInvoice, Money } from "@pbss/types";

const VAT = 0.15;
const lkr = (amount: number): Money => ({ amount, currency: "LKR" });

/** Build an invoice; balanceDue is 0 when paid, else the gross (net + VAT). */
function invoice(
  base: Omit<CustomerInvoice, "totalBeforeTax" | "tax" | "balanceDue"> & { net: number },
): CustomerInvoice {
  const { net, paid, ...rest } = base;
  return {
    ...rest,
    paid,
    totalBeforeTax: lkr(net),
    tax: lkr(net * VAT),
    balanceDue: lkr(paid ? 0 : net * (1 + VAT)),
  };
}

export const customerInvoices: CustomerInvoice[] = [
  invoice({
    id: "cinv-2026-0331",
    number: "INV-2026-0331",
    type: "Tax Invoice",
    postingDate: "2026-06-11",
    dueDate: "2026-07-11",
    net: 800000,
    paid: false,
  }),
  invoice({
    id: "cinv-2026-0318",
    number: "INV-2026-0318",
    type: "Tax Invoice",
    postingDate: "2026-05-28",
    dueDate: "2026-06-28",
    net: 1725000,
    paid: true,
  }),
  invoice({
    id: "cinv-2026-0305",
    number: "INV-2026-0305",
    type: "Tax Invoice",
    postingDate: "2026-04-09",
    dueDate: "2026-05-09",
    net: 645000,
    paid: true,
  }),
  invoice({
    id: "cinv-pf-2026-0148",
    number: "PRO-2026-0148",
    type: "Proforma Invoice",
    postingDate: "2026-06-20",
    dueDate: "2026-07-20",
    net: 750000,
    paid: false,
  }),
  invoice({
    id: "cinv-pf-2026-0142",
    number: "PRO-2026-0142",
    type: "Proforma Invoice",
    postingDate: "2026-06-05",
    dueDate: "2026-07-05",
    net: 1000000,
    paid: false,
  }),
  invoice({
    id: "cinv-2026-0289",
    number: "INV-2026-0289",
    type: "Tax Invoice",
    postingDate: "2026-04-22",
    dueDate: "2026-05-22",
    net: 845000,
    paid: true,
  }),
  invoice({
    id: "cinv-2026-0276",
    number: "INV-2026-0276",
    type: "Tax Invoice",
    postingDate: "2026-05-26",
    dueDate: "2026-06-26",
    net: 440000,
    paid: false,
  }),
  invoice({
    id: "cinv-2026-0254",
    number: "INV-2026-0254",
    type: "Tax Invoice",
    postingDate: "2026-03-18",
    dueDate: "2026-04-18",
    net: 835000,
    paid: true,
  }),
  invoice({
    id: "cinv-pf-2026-0156",
    number: "PRO-2026-0156",
    type: "Proforma Invoice",
    postingDate: "2026-06-26",
    dueDate: "2026-07-26",
    net: 500000,
    paid: false,
  }),
  invoice({
    id: "cinv-2026-0341",
    number: "INV-2026-0341",
    type: "Tax Invoice",
    postingDate: "2026-06-18",
    dueDate: "2026-07-18",
    net: 540000,
    paid: false,
  }),
  invoice({
    id: "cinv-2026-0233",
    number: "INV-2026-0233",
    type: "Tax Invoice",
    postingDate: "2026-02-28",
    dueDate: "2026-03-28",
    net: 1200000,
    paid: true,
  }),
  invoice({
    id: "cinv-pf-2026-0131",
    number: "PRO-2026-0131",
    type: "Proforma Invoice",
    postingDate: "2026-05-15",
    dueDate: "2026-06-15",
    net: 360000,
    paid: true,
  }),
];

export function getCustomerInvoice(id: string): CustomerInvoice | undefined {
  return customerInvoices.find((i) => i.id === id);
}

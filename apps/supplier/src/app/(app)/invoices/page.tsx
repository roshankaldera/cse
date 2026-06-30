import type { Metadata } from "next";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
  PageHeader,
  StatCard,
} from "@pbss/ui";
import { formatMoney } from "@pbss/lib";
import { supplierInvoices } from "@pbss/mock-data/supplier";
import { InvoicesView } from "@/features/invoices/invoices-view";

export const metadata: Metadata = { title: "Invoices & Payments" };

export default async function InvoicesPage({
  searchParams,
}: {
  searchParams: Promise<{ new?: string; po?: string }>;
}) {
  const { new: openNew, po } = await searchParams;

  const awaitingValue = supplierInvoices
    .filter((i) => i.status === "Pending Approval" || i.status === "Approved")
    .reduce((s, i) => s + i.total.amount, 0);
  const paidValue = supplierInvoices
    .filter((i) => i.status === "Paid")
    .reduce((s, i) => s + i.total.amount, 0);

  return (
    <div className="space-y-6">
      <PageHeader
        breadcrumbs={
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="/">Home</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Invoices &amp; Payments</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        }
        title="Invoices & Payments"
        description="Submit invoices against purchase orders and track their payment lifecycle."
      />

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Awaiting payment" value={formatMoney(awaitingValue)} />
        <StatCard label="Paid to date" value={formatMoney(paidValue)} />
        <StatCard label="Total invoices" value={String(supplierInvoices.length)} />
      </div>

      <InvoicesView
        data={supplierInvoices}
        openNew={openNew === "1"}
        defaultPo={po}
      />
    </div>
  );
}

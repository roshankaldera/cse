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
import { customerInvoices } from "@pbss/mock-data/customer";
import { InvoicesTable } from "@/features/invoices/invoices-table";

export const metadata: Metadata = { title: "Invoices" };

export default function InvoicesPage() {
  const outstanding = customerInvoices.reduce((s, i) => s + i.balanceDue.amount, 0);
  const taxCount = customerInvoices.filter((i) => i.type === "Tax Invoice").length;
  const proformaCount = customerInvoices.filter((i) => i.type === "Proforma Invoice").length;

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
                <BreadcrumbPage>Invoices</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        }
        title="Invoices & Proforma"
        description="Download and reconcile the tax invoices and proforma invoices issued to you by the Exchange."
      />

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Outstanding balance" value={formatMoney(outstanding)} />
        <StatCard label="Tax invoices" value={String(taxCount)} />
        <StatCard label="Proforma invoices" value={String(proformaCount)} />
      </div>

      <InvoicesTable data={customerInvoices} />
    </div>
  );
}

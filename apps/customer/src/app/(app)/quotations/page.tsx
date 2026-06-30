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
import { salesQuotations } from "@pbss/mock-data/customer";
import { QuotationsTable } from "@/features/quotations/quotations-table";

export const metadata: Metadata = { title: "Quotations" };

export default function QuotationsPage() {
  const pending = salesQuotations.filter((q) => q.status === "Pending Review").length;
  const approved = salesQuotations.filter((q) => q.status === "Approved").length;
  const openValue = salesQuotations
    .filter((q) => q.status === "Pending Review")
    .reduce((s, q) => s + q.total.amount, 0);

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
                <BreadcrumbPage>Quotations</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        }
        title="Sales Quotations"
        description="Quotations issued to you by the Colombo Stock Exchange. Review and approve or reject each one."
      />

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Total quotations" value={String(salesQuotations.length)} />
        <StatCard label="Pending review" value={String(pending)} hint={formatMoney(openValue)} />
        <StatCard label="Approved" value={String(approved)} />
      </div>

      <QuotationsTable data={salesQuotations} />
    </div>
  );
}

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
import { advancePayments } from "@pbss/mock-data/customer";
import { AdvancePaymentsList } from "@/features/advance-payments/advance-payments-list";

export const metadata: Metadata = { title: "Advance Payments" };

export default function AdvancePaymentsPage() {
  const awaiting = advancePayments.filter(
    (a) => a.status === "Awaiting Acknowledgement",
  ).length;
  const confirmed = advancePayments.filter((a) => a.status === "Confirmed").length;
  const requestedValue = advancePayments
    .filter((a) => a.status !== "Confirmed")
    .reduce((s, a) => s + a.requestedAmount.amount, 0);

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
                <BreadcrumbPage>Advance Payments</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        }
        title="Advance Payments"
        description="Acknowledge advance payment requests, submit proof of payment, and track confirmations from the Exchange."
      />

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Awaiting acknowledgement" value={String(awaiting)} />
        <StatCard label="Outstanding requested" value={formatMoney(requestedValue)} />
        <StatCard label="Confirmed" value={String(confirmed)} />
      </div>

      <AdvancePaymentsList data={advancePayments} />
    </div>
  );
}

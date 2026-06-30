import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  PageHeader,
  StatusBadge,
  StatusTracker,
} from "@pbss/ui";
import { formatDate, formatMoney } from "@pbss/lib";
import type { TrackerStep } from "@pbss/types";
import { getSupplierInvoice, supplierInvoices } from "@pbss/mock-data/supplier";
import { PaymentAdviceButton } from "@/features/invoices/payment-advice-button";

export function generateStaticParams() {
  return supplierInvoices.map((i) => ({ id: i.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const invoice = getSupplierInvoice(id);
  return { title: invoice ? invoice.supplierInvoiceNumber : "Invoice" };
}

function buildSteps(
  status: string,
  invoiceDate: string,
  paymentDate?: string,
): TrackerStep[] {
  if (status === "Rejected") {
    return [
      {
        key: "submitted",
        label: "Submitted",
        state: "complete",
        timestamp: formatDate(invoiceDate),
      },
      { key: "rejected", label: "Rejected", state: "error" },
      { key: "paid", label: "Paid", state: "skipped" },
    ];
  }

  const order = ["Pending Approval", "Approved", "Paid"];
  const currentIndex = order.indexOf(status);

  return [
    {
      key: "pending",
      label: "Pending Approval",
      state: currentIndex > 0 ? "complete" : "current",
      timestamp: formatDate(invoiceDate),
    },
    {
      key: "approved",
      label: "Approved",
      state:
        currentIndex > 1 ? "complete" : currentIndex === 1 ? "current" : "upcoming",
    },
    {
      key: "paid",
      label: "Paid",
      state: currentIndex === 2 ? "complete" : "upcoming",
      timestamp: paymentDate ? formatDate(paymentDate) : undefined,
    },
  ];
}

export default async function InvoiceDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const invoice = getSupplierInvoice(id);
  if (!invoice) notFound();

  const steps = buildSteps(invoice.status, invoice.invoiceDate, invoice.paymentDate);
  const isPaid = invoice.status === "Paid";

  return (
    <div className="space-y-6">
      <PageHeader
        breadcrumbs={
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="/invoices">Invoices &amp; Payments</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>{invoice.supplierInvoiceNumber}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        }
        eyebrow={
          <span className="inline-flex items-center gap-2">
            Invoice <StatusBadge status={invoice.status} />
          </span>
        }
        title={invoice.supplierInvoiceNumber}
        description={`Against ${invoice.poNumber} · Dated ${formatDate(invoice.invoiceDate)}`}
        actions={
          <>
            <Button variant="outline" asChild>
              <Link href="/invoices">
                <ArrowLeft /> Back
              </Link>
            </Button>
            {isPaid && (
              <PaymentAdviceButton reference={invoice.supplierInvoiceNumber} />
            )}
          </>
        }
      />

      <Card>
        <CardHeader>
          <CardTitle>Payment lifecycle</CardTitle>
        </CardHeader>
        <CardContent>
          <StatusTracker steps={steps} />
        </CardContent>
      </Card>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Invoice summary</CardTitle>
          </CardHeader>
          <CardContent>
            <dl className="grid gap-4 sm:grid-cols-2">
              <div>
                <dt className="text-xs text-muted-foreground">Supplier invoice no</dt>
                <dd className="text-sm font-medium">{invoice.supplierInvoiceNumber}</dd>
              </div>
              <div>
                <dt className="text-xs text-muted-foreground">Purchase order</dt>
                <dd className="text-sm font-medium">{invoice.poNumber}</dd>
              </div>
              <div>
                <dt className="text-xs text-muted-foreground">SAP A/P reference</dt>
                <dd className="text-sm font-medium">
                  {invoice.sapRef ?? <span className="text-muted-foreground">Not yet assigned</span>}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-muted-foreground">Invoice date</dt>
                <dd className="text-sm font-medium">{formatDate(invoice.invoiceDate)}</dd>
              </div>
            </dl>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Amounts</CardTitle>
          </CardHeader>
          <CardContent>
            <dl className="space-y-2 text-sm">
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Net amount</dt>
                <dd className="tabular-nums">{formatMoney(invoice.amount)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Tax (VAT)</dt>
                <dd className="tabular-nums">{formatMoney(invoice.tax)}</dd>
              </div>
              <div className="flex justify-between border-t border-border pt-2 text-base font-semibold">
                <dt>Total</dt>
                <dd className="tabular-nums">{formatMoney(invoice.total)}</dd>
              </div>
            </dl>
          </CardContent>
        </Card>
      </div>

      {isPaid && (
        <Card>
          <CardHeader>
            <CardTitle>Payment details</CardTitle>
          </CardHeader>
          <CardContent>
            <dl className="grid gap-4 sm:grid-cols-2">
              <div>
                <dt className="text-xs text-muted-foreground">Payment reference</dt>
                <dd className="text-sm font-medium tabular-nums">
                  {invoice.paymentReference}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-muted-foreground">Payment date</dt>
                <dd className="text-sm font-medium">
                  {invoice.paymentDate ? formatDate(invoice.paymentDate) : "—"}
                </dd>
              </div>
            </dl>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

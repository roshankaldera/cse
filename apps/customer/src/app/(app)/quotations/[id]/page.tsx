import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, CalendarClock, Download } from "lucide-react";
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
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@pbss/ui";
import { formatDate, formatMoney, formatNumber, formatPercent } from "@pbss/lib";
import { getSalesQuotation, salesQuotations } from "@pbss/mock-data/customer";
import { QuotationActions } from "@/features/quotations/quotation-actions";

export function generateStaticParams() {
  return salesQuotations.map((q) => ({ id: q.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const q = getSalesQuotation(id);
  return { title: q ? q.number : "Quotation" };
}

export default async function QuotationDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const quotation = getSalesQuotation(id);
  if (!quotation) notFound();

  return (
    <div className="space-y-6">
      <PageHeader
        breadcrumbs={
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="/quotations">Quotations</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>{quotation.number}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        }
        eyebrow={
          <span className="inline-flex items-center gap-2">
            Sales Quotation <StatusBadge status={quotation.status} />
          </span>
        }
        title={quotation.number}
        description={`${quotation.service} · Issued ${formatDate(quotation.date)} · Valid until ${formatDate(quotation.validUntil)}`}
        actions={
          <>
            <Button variant="outline" asChild>
              <Link href="/quotations">
                <ArrowLeft /> Back
              </Link>
            </Button>
            <Button variant="outline">
              <Download /> Download PDF
            </Button>
          </>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardContent className="flex items-start gap-3 p-5">
            <span className="flex size-9 items-center justify-center rounded-lg bg-accent text-accent-foreground">
              <CalendarClock className="size-4.5" />
            </span>
            <div>
              <p className="text-xs text-muted-foreground">Issued</p>
              <p className="text-sm font-medium">{formatDate(quotation.date)}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-start gap-3 p-5">
            <span className="flex size-9 items-center justify-center rounded-lg bg-accent text-accent-foreground">
              <CalendarClock className="size-4.5" />
            </span>
            <div>
              <p className="text-xs text-muted-foreground">Valid until</p>
              <p className="text-sm font-medium">{formatDate(quotation.validUntil)}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-start gap-3 p-5">
            <span className="flex size-9 items-center justify-center rounded-lg bg-accent text-accent-foreground">
              <Download className="size-4.5" />
            </span>
            <div>
              <p className="text-xs text-muted-foreground">Quoted total</p>
              <p className="text-sm font-medium tabular-nums">{formatMoney(quotation.total)}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Line items</CardTitle>
        </CardHeader>
        <CardContent className="pt-0">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead>Description</TableHead>
                <TableHead className="text-right">Qty</TableHead>
                <TableHead className="text-right">Unit Price</TableHead>
                <TableHead className="text-right">Tax</TableHead>
                <TableHead className="text-right">Line Total</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {quotation.lines.map((line) => (
                <TableRow key={line.id} className="hover:bg-transparent">
                  <TableCell>
                    <p className="font-medium">{line.description}</p>
                  </TableCell>
                  <TableCell className="text-right tabular-nums">
                    {formatNumber(line.quantity)}
                  </TableCell>
                  <TableCell className="text-right tabular-nums">
                    {formatMoney(line.unitPrice)}
                  </TableCell>
                  <TableCell className="text-right tabular-nums text-muted-foreground">
                    {formatPercent(line.taxRate)}
                  </TableCell>
                  <TableCell className="text-right font-medium tabular-nums">
                    {formatMoney(line.lineTotal)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          <div className="mt-4 flex justify-end">
            <dl className="w-full max-w-xs space-y-2 text-sm">
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Subtotal</dt>
                <dd className="tabular-nums">{formatMoney(quotation.subtotal)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Tax (VAT)</dt>
                <dd className="tabular-nums">{formatMoney(quotation.tax)}</dd>
              </div>
              <div className="flex justify-between border-t border-border pt-2 text-base font-semibold">
                <dt>Total</dt>
                <dd className="tabular-nums">{formatMoney(quotation.total)}</dd>
              </div>
            </dl>
          </div>
        </CardContent>
      </Card>

      <QuotationActions quotation={quotation} />
    </div>
  );
}

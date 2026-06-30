import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, CheckCircle2, Lock } from "lucide-react";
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
  CountdownTimer,
  PageHeader,
  StatusBadge,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@pbss/ui";
import { formatDate, formatNumber } from "@pbss/lib";
import { getRfxEvent, rfxEvents } from "@pbss/mock-data/supplier";
import { QuotationForm } from "@/features/rfq/quotation-form";

export function generateStaticParams() {
  return rfxEvents.map((r) => ({ id: r.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const rfx = getRfxEvent(id);
  return { title: rfx ? rfx.reference : "RFQ" };
}

export default async function RfqDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const rfx = getRfxEvent(id);
  if (!rfx) notFound();

  const isClosed =
    rfx.status === "Submitted" ||
    rfx.status === "Closed" ||
    rfx.status === "Awarded";

  return (
    <div className="space-y-6">
      <PageHeader
        breadcrumbs={
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="/rfq">RFQ &amp; Tenders</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>{rfx.reference}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        }
        eyebrow={
          <span className="inline-flex items-center gap-2">
            {rfx.type} <StatusBadge status={rfx.status} />
          </span>
        }
        title={rfx.title}
        description={rfx.description}
        actions={
          <Button variant="outline" asChild>
            <Link href="/rfq">
              <ArrowLeft /> Back
            </Link>
          </Button>
        }
      />

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Event overview</CardTitle>
          </CardHeader>
          <CardContent>
            <dl className="grid gap-4 sm:grid-cols-2">
              <div>
                <dt className="text-xs text-muted-foreground">Reference</dt>
                <dd className="text-sm font-medium">{rfx.reference}</dd>
              </div>
              <div>
                <dt className="text-xs text-muted-foreground">Type</dt>
                <dd className="text-sm font-medium">{rfx.type}</dd>
              </div>
              <div>
                <dt className="text-xs text-muted-foreground">Category</dt>
                <dd className="text-sm font-medium">{rfx.category}</dd>
              </div>
              <div>
                <dt className="text-xs text-muted-foreground">Published</dt>
                <dd className="text-sm font-medium">{formatDate(rfx.publishedAt)}</dd>
              </div>
              <div>
                <dt className="text-xs text-muted-foreground">Closing date</dt>
                <dd className="text-sm font-medium">{formatDate(rfx.closingAt)}</dd>
              </div>
              <div>
                <dt className="text-xs text-muted-foreground">Status</dt>
                <dd>
                  <StatusBadge status={rfx.status} />
                </dd>
              </div>
            </dl>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Time remaining</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <CountdownTimer deadline={rfx.closingAt} />
            <p className="text-xs text-muted-foreground">
              Submissions close {formatDate(rfx.closingAt)} at 16:00.
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Requested items</CardTitle>
        </CardHeader>
        <CardContent className="pt-0">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead>Item</TableHead>
                <TableHead className="text-right">Quantity</TableHead>
                <TableHead>UoM</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rfx.lines.map((line) => (
                <TableRow key={line.id} className="hover:bg-transparent">
                  <TableCell>
                    <p className="font-medium">{line.description}</p>
                    <p className="text-xs text-muted-foreground">{line.itemCode}</p>
                  </TableCell>
                  <TableCell className="text-right tabular-nums">
                    {formatNumber(line.quantity)}
                  </TableCell>
                  <TableCell className="text-muted-foreground">{line.uom}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {isClosed ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center gap-3 py-12 text-center">
            <span className="flex size-12 items-center justify-center rounded-full bg-accent text-accent-foreground">
              {rfx.status === "Submitted" ? (
                <CheckCircle2 className="size-6" />
              ) : (
                <Lock className="size-6" />
              )}
            </span>
            <div className="space-y-1">
              <h3 className="text-base font-semibold">
                {rfx.status === "Submitted"
                  ? "Quotation already submitted"
                  : "This event is closed"}
              </h3>
              <p className="max-w-md text-sm text-muted-foreground">
                {rfx.status === "Submitted"
                  ? "Your response to this event has been received and is under review. No further changes can be made."
                  : "Submissions are no longer accepted for this event. It is now read-only."}
              </p>
            </div>
          </CardContent>
        </Card>
      ) : (
        <>
          <div>
            <h2 className="text-lg font-semibold tracking-tight">Submit your quotation</h2>
            <p className="text-sm text-muted-foreground">
              Provide unit pricing, commercial terms and supporting documents.
            </p>
          </div>
          <QuotationForm rfx={rfx} />
        </>
      )}
    </div>
  );
}

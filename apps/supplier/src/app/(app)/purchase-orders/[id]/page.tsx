import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, Download, MapPin, Plus, User } from "lucide-react";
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
import { getPurchaseOrder, purchaseOrders } from "@pbss/mock-data/supplier";

export function generateStaticParams() {
  return purchaseOrders.map((p) => ({ id: p.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const po = getPurchaseOrder(id);
  return { title: po ? po.number : "Purchase Order" };
}

export default async function PurchaseOrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const po = getPurchaseOrder(id);
  if (!po) notFound();

  return (
    <div className="space-y-6">
      <PageHeader
        breadcrumbs={
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="/purchase-orders">Purchase Orders</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>{po.number}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        }
        eyebrow={
          <span className="inline-flex items-center gap-2">
            Purchase Order <StatusBadge status={po.status} />
          </span>
        }
        title={po.number}
        description={`Issued ${formatDate(po.date)} · Delivery due ${formatDate(po.deliveryDueDate)}`}
        actions={
          <>
            <Button variant="outline" asChild>
              <Link href="/purchase-orders">
                <ArrowLeft /> Back
              </Link>
            </Button>
            <Button variant="outline">
              <Download /> Download PO
            </Button>
            <Button asChild>
              <Link href={`/invoices?new=1&po=${po.number}`}>
                <Plus /> Submit invoice
              </Link>
            </Button>
          </>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardContent className="flex items-start gap-3 p-5">
            <span className="flex size-9 items-center justify-center rounded-lg bg-accent text-accent-foreground">
              <User className="size-4.5" />
            </span>
            <div>
              <p className="text-xs text-muted-foreground">Buyer contact</p>
              <p className="text-sm font-medium">{po.buyerContact}</p>
            </div>
          </CardContent>
        </Card>
        <Card className="sm:col-span-1 lg:col-span-2">
          <CardContent className="flex items-start gap-3 p-5">
            <span className="flex size-9 items-center justify-center rounded-lg bg-accent text-accent-foreground">
              <MapPin className="size-4.5" />
            </span>
            <div>
              <p className="text-xs text-muted-foreground">Ship-to address</p>
              <p className="text-sm font-medium">{po.shipToAddress}</p>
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
                <TableHead>Item</TableHead>
                <TableHead className="text-right">Qty</TableHead>
                <TableHead>UoM</TableHead>
                <TableHead className="text-right">Unit Price</TableHead>
                <TableHead className="text-right">Tax</TableHead>
                <TableHead className="text-right">Line Total</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {po.lines.map((line) => (
                <TableRow key={line.id} className="hover:bg-transparent">
                  <TableCell>
                    <p className="font-medium">{line.description}</p>
                    <p className="text-xs text-muted-foreground">{line.itemCode}</p>
                  </TableCell>
                  <TableCell className="text-right tabular-nums">
                    {formatNumber(line.quantity)}
                  </TableCell>
                  <TableCell className="text-muted-foreground">{line.uom}</TableCell>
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
                <dd className="tabular-nums">{formatMoney(po.subtotal)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Tax (VAT)</dt>
                <dd className="tabular-nums">{formatMoney(po.tax)}</dd>
              </div>
              <div className="flex justify-between border-t border-border pt-2 text-base font-semibold">
                <dt>Total</dt>
                <dd className="tabular-nums">{formatMoney(po.total)}</dd>
              </div>
            </dl>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

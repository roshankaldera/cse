import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, Download } from "lucide-react";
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
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@pbss/ui";
import { formatDate, formatMoney, formatNumber } from "@pbss/lib";
import { getSalesOrder, salesOrders } from "@pbss/mock-data/customer";
import type { OrderStatus, TrackerStep } from "@pbss/types";

const LIFECYCLE: { key: OrderStatus; label: string }[] = [
  { key: "Ordered", label: "Ordered" },
  { key: "In Progress", label: "In Progress" },
  { key: "Dispatched", label: "Dispatched" },
  { key: "Delivered", label: "Delivered" },
];

function buildSteps(status: OrderStatus): TrackerStep[] {
  const currentIndex = LIFECYCLE.findIndex((s) => s.key === status);
  return LIFECYCLE.map((step, i) => ({
    key: step.key,
    label: step.label,
    state:
      i < currentIndex
        ? "complete"
        : i === currentIndex
          ? "current"
          : "upcoming",
  }));
}

export function generateStaticParams() {
  return salesOrders.map((o) => ({ id: o.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const order = getSalesOrder(id);
  return { title: order ? order.number : "Order" };
}

export default async function OrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const order = getSalesOrder(id);
  if (!order) notFound();

  const net = order.lines.reduce((s, l) => s + l.lineTotal, 0);

  return (
    <div className="space-y-6">
      <PageHeader
        breadcrumbs={
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="/orders">Orders</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>{order.number}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        }
        eyebrow={
          <span className="inline-flex items-center gap-2">
            Sales Order <StatusBadge status={order.status} />
          </span>
        }
        title={order.number}
        description={`Placed ${formatDate(order.date)} · Estimated delivery ${formatDate(order.estimatedDelivery)}`}
        actions={
          <>
            <Button variant="outline" asChild>
              <Link href="/orders">
                <ArrowLeft /> Back
              </Link>
            </Button>
            <Button variant="outline">
              <Download /> Download confirmation
            </Button>
          </>
        }
      />

      <Card>
        <CardHeader>
          <CardTitle>Order status</CardTitle>
        </CardHeader>
        <CardContent>
          <StatusTracker steps={buildSteps(order.status)} />
        </CardContent>
      </Card>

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
                <TableHead className="text-right">Line Total</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {order.lines.map((line) => (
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
                <dd className="tabular-nums">{formatMoney(net)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Tax (VAT)</dt>
                <dd className="tabular-nums">{formatMoney(net * 0.15)}</dd>
              </div>
              <div className="flex justify-between border-t border-border pt-2 text-base font-semibold">
                <dt>Total</dt>
                <dd className="tabular-nums">{formatMoney(order.total)}</dd>
              </div>
            </dl>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

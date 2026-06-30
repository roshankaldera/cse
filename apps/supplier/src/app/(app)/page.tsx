import Link from "next/link";
import {
  ArrowRight,
  Clock,
  FileText,
  Plus,
  Receipt,
  ShoppingCart,
  Wallet,
} from "lucide-react";
import {
  AreaTrend,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  DonutChart,
  PageHeader,
  StatCard,
  StatusBadge,
  Timeline,
} from "@pbss/ui";
import { formatMoney, formatRelative } from "@pbss/lib";
import { currentSupplier, purchaseOrders, rfxEvents, supplierInvoices } from "@pbss/mock-data/supplier";
import { supplierActivity } from "@pbss/mock-data";

const openPos = purchaseOrders.filter((p) => p.status === "Open" || p.status === "Partially Received");
const openPoValue = openPos.reduce((s, p) => s + p.total.amount, 0);
const activeRfx = rfxEvents.filter((r) => r.status === "Invited" || r.status === "Draft Saved");
const pendingInvoices = supplierInvoices.filter((i) => i.status === "Pending Approval" || i.status === "Approved");
const pendingValue = pendingInvoices.reduce((s, i) => s + i.total.amount, 0);
const paidValue = supplierInvoices.filter((i) => i.status === "Paid").reduce((s, i) => s + i.total.amount, 0);

const poTrend = [
  { label: "Jan", value: 2.1 },
  { label: "Feb", value: 2.8 },
  { label: "Mar", value: 2.4 },
  { label: "Apr", value: 3.6 },
  { label: "May", value: 3.1 },
  { label: "Jun", value: 4.2 },
].map((d) => ({ label: d.label, value: d.value * 1_000_000 }));

const invoiceMix = (() => {
  const counts: Record<string, number> = {};
  for (const i of supplierInvoices) counts[i.status] = (counts[i.status] ?? 0) + 1;
  return Object.entries(counts).map(([label, value]) => ({ label, value }));
})();

const upcomingRfx = [...activeRfx]
  .sort((a, b) => +new Date(a.closingAt) - +new Date(b.closingAt))
  .slice(0, 4);

const recentPos = [...purchaseOrders]
  .sort((a, b) => +new Date(b.date) - +new Date(a.date))
  .slice(0, 5);

export default function DashboardPage() {
  const firstName = currentSupplier.legalName.split(" ")[0];
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Supplier dashboard"
        title={`Welcome back, ${firstName}`}
        description="Here's what's happening across your account with the Colombo Stock Exchange."
        actions={
          <>
            <Button variant="outline" asChild>
              <Link href="/rfq">
                <FileText /> Respond to RFQ
              </Link>
            </Button>
            <Button asChild>
              <Link href="/invoices?new=1">
                <Plus /> Submit invoice
              </Link>
            </Button>
          </>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Open purchase orders"
          value={String(openPos.length)}
          hint={formatMoney(openPoValue)}
          icon={ShoppingCart}
          delta={{ value: "12%", trend: "up" }}
        />
        <StatCard
          label="Active RFQs"
          value={String(activeRfx.length)}
          hint={`${upcomingRfx.length} closing soon`}
          icon={FileText}
        />
        <StatCard
          label="Awaiting payment"
          value={formatMoney(pendingValue)}
          hint={`${pendingInvoices.length} invoices in progress`}
          icon={Wallet}
          delta={{ value: "3", trend: "flat" }}
        />
        <StatCard
          label="Paid year-to-date"
          value={formatMoney(paidValue)}
          hint="Across all settled invoices"
          icon={Receipt}
          delta={{ value: "8%", trend: "up" }}
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Purchase order value</CardTitle>
          </CardHeader>
          <CardContent>
            <AreaTrend data={poTrend} valueFormat="money" height={260} />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Invoices by status</CardTitle>
          </CardHeader>
          <CardContent>
            <DonutChart data={invoiceMix} height={260} />
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="flex-row items-center justify-between">
            <CardTitle>Recent purchase orders</CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/purchase-orders">
                View all <ArrowRight />
              </Link>
            </Button>
          </CardHeader>
          <CardContent className="pt-0">
            <ul className="divide-y divide-border">
              {recentPos.map((po) => (
                <li key={po.id}>
                  <Link
                    href={`/purchase-orders/${po.id}`}
                    className="flex items-center justify-between gap-4 py-3 transition-colors hover:bg-accent/40 -mx-2 px-2 rounded-lg"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-medium">{po.number}</p>
                      <p className="truncate text-xs text-muted-foreground">
                        {po.buyerContact} · Due {new Date(po.deliveryDueDate).toLocaleDateString("en-LK", { day: "numeric", month: "short" })}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-medium tabular-nums">
                        {formatMoney(po.total)}
                      </span>
                      <StatusBadge status={po.status} />
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <Clock className="size-4 text-muted-foreground" /> RFQ deadlines
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 pt-0">
              {upcomingRfx.map((rfx) => (
                <Link
                  key={rfx.id}
                  href={`/rfq/${rfx.id}`}
                  className="block rounded-lg border border-border p-3 transition-colors hover:border-primary/40"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-muted-foreground">
                      {rfx.reference}
                    </span>
                    <StatusBadge status={rfx.status} />
                  </div>
                  <p className="mt-1 line-clamp-1 text-sm font-medium">{rfx.title}</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Closes {new Date(rfx.closingAt).toLocaleDateString("en-LK", { day: "numeric", month: "short", year: "numeric" })}
                  </p>
                </Link>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent activity</CardTitle>
        </CardHeader>
        <CardContent>
          <Timeline
            items={supplierActivity.slice(0, 5).map((a) => ({
              id: a.id,
              title: (
                <span>
                  <span className="font-semibold">{a.actor}</span> {a.action}{" "}
                  <span className="text-muted-foreground">{a.target}</span>
                </span>
              ),
              timestamp: formatRelative(a.timestamp),
              tone: "primary",
            }))}
          />
        </CardContent>
      </Card>
    </div>
  );
}

import Link from "next/link";
import {
  ArrowRight,
  Clock,
  FileText,
  LifeBuoy,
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
import {
  currentCustomer,
  customerInvoices,
  salesOrders,
  salesQuotations,
  supportTickets,
} from "@pbss/mock-data/customer";
import { customerActivity } from "@pbss/mock-data";

const pendingQuotations = salesQuotations.filter((q) => q.status === "Pending Review");
const activeOrders = salesOrders.filter((o) => o.status !== "Delivered");
const outstandingBalance = customerInvoices.reduce((s, i) => s + i.balanceDue.amount, 0);
const openTickets = supportTickets.filter((t) => t.status !== "Resolved");

const spendTrend = [
  { label: "Jan", value: 1.2 },
  { label: "Feb", value: 1.7 },
  { label: "Mar", value: 1.5 },
  { label: "Apr", value: 2.3 },
  { label: "May", value: 2.0 },
  { label: "Jun", value: 2.9 },
].map((d) => ({ label: d.label, value: d.value * 1_000_000 }));

const ordersByStatus = (() => {
  const counts: Record<string, number> = {};
  for (const o of salesOrders) counts[o.status] = (counts[o.status] ?? 0) + 1;
  return Object.entries(counts).map(([label, value]) => ({ label, value }));
})();

const upcomingQuotations = [...pendingQuotations]
  .sort((a, b) => +new Date(a.validUntil) - +new Date(b.validUntil))
  .slice(0, 4);

const recentQuotations = [...salesQuotations]
  .sort((a, b) => +new Date(b.date) - +new Date(a.date))
  .slice(0, 5);

export default function DashboardPage() {
  const firstWord = currentCustomer.companyName.split(" ")[0];
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Customer dashboard"
        title={`Welcome back, ${firstWord}`}
        description={`Here's what's happening across your account with the Colombo Stock Exchange (${currentCustomer.ticker}).`}
        actions={
          <>
            <Button variant="outline" asChild>
              <Link href="/support/new">
                <LifeBuoy /> Raise ticket
              </Link>
            </Button>
            <Button asChild>
              <Link href="/quotations">
                <FileText /> View quotations
              </Link>
            </Button>
          </>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Pending quotations"
          value={String(pendingQuotations.length)}
          hint="Awaiting your review"
          icon={FileText}
          delta={{ value: "2", trend: "up" }}
        />
        <StatCard
          label="Active orders"
          value={String(activeOrders.length)}
          hint={`${salesOrders.length} orders in total`}
          icon={ShoppingCart}
        />
        <StatCard
          label="Outstanding balance"
          value={formatMoney(outstandingBalance)}
          hint="Across unpaid invoices"
          icon={Wallet}
          delta={{ value: "4%", trend: "down" }}
        />
        <StatCard
          label="Open support tickets"
          value={String(openTickets.length)}
          hint="Including post-project inquiries"
          icon={LifeBuoy}
          delta={{ value: "1", trend: "flat" }}
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Spend over time</CardTitle>
          </CardHeader>
          <CardContent>
            <AreaTrend data={spendTrend} valueFormat="money" height={260} />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Orders by status</CardTitle>
          </CardHeader>
          <CardContent>
            <DonutChart data={ordersByStatus} height={260} />
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="flex-row items-center justify-between">
            <CardTitle>Recent quotations</CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/quotations">
                View all <ArrowRight />
              </Link>
            </Button>
          </CardHeader>
          <CardContent className="pt-0">
            <ul className="divide-y divide-border">
              {recentQuotations.map((q) => (
                <li key={q.id}>
                  <Link
                    href={`/quotations/${q.id}`}
                    className="-mx-2 flex items-center justify-between gap-4 rounded-lg px-2 py-3 transition-colors hover:bg-accent/40"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-medium">{q.number}</p>
                      <p className="truncate text-xs text-muted-foreground">
                        {q.service} · Valid until{" "}
                        {new Date(q.validUntil).toLocaleDateString("en-LK", { day: "numeric", month: "short" })}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-medium tabular-nums">
                        {formatMoney(q.total)}
                      </span>
                      <StatusBadge status={q.status} />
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
                <Clock className="size-4 text-muted-foreground" /> Quotations to review
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 pt-0">
              {upcomingQuotations.length === 0 ? (
                <p className="text-sm text-muted-foreground">
                  No quotations are awaiting your review.
                </p>
              ) : (
                upcomingQuotations.map((q) => (
                  <Link
                    key={q.id}
                    href={`/quotations/${q.id}`}
                    className="block rounded-lg border border-border p-3 transition-colors hover:border-primary/40"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-medium text-muted-foreground">
                        {q.number}
                      </span>
                      <StatusBadge status={q.status} />
                    </div>
                    <p className="mt-1 line-clamp-1 text-sm font-medium">{q.service}</p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Valid until{" "}
                      {new Date(q.validUntil).toLocaleDateString("en-LK", { day: "numeric", month: "short", year: "numeric" })}
                    </p>
                  </Link>
                ))
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <Receipt className="size-4 text-muted-foreground" /> Outstanding
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <p className="text-2xl font-semibold tracking-tight tabular-nums">
                {formatMoney(outstandingBalance)}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                {customerInvoices.filter((i) => !i.paid).length} invoices awaiting settlement
              </p>
              <Button variant="outline" size="sm" className="mt-3 w-full" asChild>
                <Link href="/invoices">
                  Go to invoices <ArrowRight />
                </Link>
              </Button>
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
            items={customerActivity.slice(0, 5).map((a) => ({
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

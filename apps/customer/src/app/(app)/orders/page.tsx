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
import { salesOrders } from "@pbss/mock-data/customer";
import { OrdersTable } from "@/features/orders/orders-table";

export const metadata: Metadata = { title: "Orders" };

export default function OrdersPage() {
  const active = salesOrders.filter((o) => o.status !== "Delivered").length;
  const delivered = salesOrders.filter((o) => o.status === "Delivered").length;
  const activeValue = salesOrders
    .filter((o) => o.status !== "Delivered")
    .reduce((s, o) => s + o.total.amount, 0);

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
                <BreadcrumbPage>Orders</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        }
        title="Sales Orders"
        description="Track the status and full transaction history of your orders with the Exchange — from order placement through to delivery."
      />

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Total orders" value={String(salesOrders.length)} />
        <StatCard label="In progress" value={String(active)} hint={formatMoney(activeValue)} />
        <StatCard label="Delivered" value={String(delivered)} />
      </div>

      <OrdersTable data={salesOrders} />
    </div>
  );
}

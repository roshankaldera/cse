import type { Metadata } from "next";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
  BreadcrumbLink,
  PageHeader,
  StatCard,
} from "@pbss/ui";
import { formatMoney } from "@pbss/lib";
import { purchaseOrders } from "@pbss/mock-data/supplier";
import { PurchaseOrdersTable } from "@/features/purchase-orders/purchase-orders-table";

export const metadata: Metadata = { title: "Purchase Orders" };

export default function PurchaseOrdersPage() {
  const open = purchaseOrders.filter((p) => p.status === "Open").length;
  const value = purchaseOrders
    .filter((p) => p.status !== "Cancelled" && p.status !== "Closed")
    .reduce((s, p) => s + p.total.amount, 0);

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
                <BreadcrumbPage>Purchase Orders</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        }
        title="Purchase Orders"
        description="Purchase orders issued to you by the Colombo Stock Exchange."
      />

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Total orders" value={String(purchaseOrders.length)} />
        <StatCard label="Currently open" value={String(open)} />
        <StatCard label="Active order value" value={formatMoney(value)} />
      </div>

      <PurchaseOrdersTable data={purchaseOrders} />
    </div>
  );
}

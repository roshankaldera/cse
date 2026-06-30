"use client";

import { useRouter } from "next/navigation";
import { ShoppingCart } from "lucide-react";
import {
  DataTable,
  StatusBadge,
  type ColumnDef,
} from "@pbss/ui";
import { formatDate, formatMoney } from "@pbss/lib";
import type { SalesOrder } from "@pbss/types";

const columns: ColumnDef<SalesOrder>[] = [
  {
    accessorKey: "number",
    header: "SO Number",
    cell: ({ row }) => (
      <span className="font-medium text-foreground">{row.original.number}</span>
    ),
  },
  {
    accessorKey: "date",
    header: "Order Date",
    cell: ({ row }) => (
      <span className="text-muted-foreground">{formatDate(row.original.date)}</span>
    ),
  },
  {
    accessorKey: "estimatedDelivery",
    header: "Est. Delivery",
    cell: ({ row }) => formatDate(row.original.estimatedDelivery),
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => <StatusBadge status={row.original.status} />,
    filterFn: (row, id, value) => value === undefined || row.getValue(id) === value,
  },
  {
    id: "total",
    accessorFn: (r) => r.total.amount,
    header: "Total",
    cell: ({ row }) => (
      <span className="font-medium tabular-nums">{formatMoney(row.original.total)}</span>
    ),
  },
];

export function OrdersTable({ data }: { data: SalesOrder[] }) {
  const router = useRouter();
  return (
    <DataTable
      columns={columns}
      data={data}
      searchPlaceholder="Search by SO number…"
      onRowClick={(o) => router.push(`/orders/${o.id}`)}
      emptyIcon={ShoppingCart}
      emptyTitle="No orders"
      emptyDescription="Sales orders raised from your approved quotations will appear here."
    />
  );
}

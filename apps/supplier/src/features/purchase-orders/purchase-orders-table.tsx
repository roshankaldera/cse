"use client";

import { useRouter } from "next/navigation";
import { ShoppingCart } from "lucide-react";
import {
  DataTable,
  StatusBadge,
  type ColumnDef,
} from "@pbss/ui";
import { formatDate, formatMoney } from "@pbss/lib";
import type { PurchaseOrder } from "@pbss/types";

const columns: ColumnDef<PurchaseOrder>[] = [
  {
    accessorKey: "number",
    header: "PO Number",
    cell: ({ row }) => (
      <span className="font-medium text-foreground">{row.original.number}</span>
    ),
  },
  {
    accessorKey: "date",
    header: "PO Date",
    cell: ({ row }) => (
      <span className="text-muted-foreground">{formatDate(row.original.date)}</span>
    ),
  },
  {
    accessorKey: "deliveryDueDate",
    header: "Delivery Due",
    cell: ({ row }) => formatDate(row.original.deliveryDueDate),
  },
  {
    id: "total",
    accessorFn: (r) => r.total.amount,
    header: "Order Value",
    cell: ({ row }) => (
      <span className="font-medium tabular-nums">{formatMoney(row.original.total)}</span>
    ),
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => <StatusBadge status={row.original.status} />,
    filterFn: (row, id, value) => value === undefined || row.getValue(id) === value,
  },
];

export function PurchaseOrdersTable({ data }: { data: PurchaseOrder[] }) {
  const router = useRouter();
  return (
    <DataTable
      columns={columns}
      data={data}
      searchPlaceholder="Search by PO number, buyer…"
      onRowClick={(po) => router.push(`/purchase-orders/${po.id}`)}
      emptyIcon={ShoppingCart}
      emptyTitle="No purchase orders"
      emptyDescription="Purchase orders issued to you by the Exchange will appear here."
    />
  );
}

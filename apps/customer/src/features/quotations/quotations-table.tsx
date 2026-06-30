"use client";

import { useRouter } from "next/navigation";
import { FileText } from "lucide-react";
import {
  DataTable,
  StatusBadge,
  type ColumnDef,
} from "@pbss/ui";
import { formatDate, formatMoney } from "@pbss/lib";
import type { SalesQuotation } from "@pbss/types";

const columns: ColumnDef<SalesQuotation>[] = [
  {
    accessorKey: "number",
    header: "Number",
    cell: ({ row }) => (
      <span className="font-medium text-foreground">{row.original.number}</span>
    ),
  },
  {
    accessorKey: "date",
    header: "Date",
    cell: ({ row }) => (
      <span className="text-muted-foreground">{formatDate(row.original.date)}</span>
    ),
  },
  {
    accessorKey: "validUntil",
    header: "Valid Until",
    cell: ({ row }) => formatDate(row.original.validUntil),
  },
  {
    accessorKey: "service",
    header: "Service",
    cell: ({ row }) => (
      <span className="line-clamp-1 max-w-xs">{row.original.service}</span>
    ),
  },
  {
    id: "total",
    accessorFn: (r) => r.total.amount,
    header: "Total",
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

export function QuotationsTable({ data }: { data: SalesQuotation[] }) {
  const router = useRouter();
  return (
    <DataTable
      columns={columns}
      data={data}
      searchPlaceholder="Search by number, service…"
      onRowClick={(q) => router.push(`/quotations/${q.id}`)}
      emptyIcon={FileText}
      emptyTitle="No quotations"
      emptyDescription="Sales quotations issued to you by the Exchange will appear here."
    />
  );
}

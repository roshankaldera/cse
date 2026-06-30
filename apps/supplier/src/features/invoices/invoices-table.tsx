"use client";

import { useRouter } from "next/navigation";
import { Receipt } from "lucide-react";
import {
  DataTable,
  StatusBadge,
  type ColumnDef,
} from "@pbss/ui";
import { formatDate, formatMoney } from "@pbss/lib";
import type { SupplierInvoice } from "@pbss/types";

const columns: ColumnDef<SupplierInvoice>[] = [
  {
    accessorKey: "supplierInvoiceNumber",
    header: "Supplier Inv No",
    cell: ({ row }) => (
      <span className="font-medium text-foreground">
        {row.original.supplierInvoiceNumber}
      </span>
    ),
  },
  {
    accessorKey: "poNumber",
    header: "PO Number",
    cell: ({ row }) => (
      <span className="text-muted-foreground">{row.original.poNumber}</span>
    ),
  },
  {
    accessorKey: "sapRef",
    header: "SAP Ref",
    cell: ({ row }) =>
      row.original.sapRef ? (
        <span className="tabular-nums">{row.original.sapRef}</span>
      ) : (
        <span className="text-muted-foreground/60">—</span>
      ),
  },
  {
    id: "total",
    accessorFn: (r) => r.total.amount,
    header: "Amount",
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
  {
    accessorKey: "paymentDate",
    header: "Payment Date",
    cell: ({ row }) =>
      row.original.paymentDate ? (
        <span className="tabular-nums">{formatDate(row.original.paymentDate)}</span>
      ) : (
        <span className="text-muted-foreground/60">—</span>
      ),
  },
];

export function InvoicesTable({ data }: { data: SupplierInvoice[] }) {
  const router = useRouter();
  return (
    <DataTable
      columns={columns}
      data={data}
      searchPlaceholder="Search by invoice or PO number…"
      onRowClick={(inv) => router.push(`/invoices/${inv.id}`)}
      emptyIcon={Receipt}
      emptyTitle="No invoices yet"
      emptyDescription="Invoices you submit against purchase orders will appear here."
    />
  );
}

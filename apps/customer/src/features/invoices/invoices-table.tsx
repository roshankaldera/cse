"use client";

import { useMemo, useState } from "react";
import { Download, Receipt } from "lucide-react";
import {
  Badge,
  Button,
  DataTable,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  toast,
  type ColumnDef,
} from "@pbss/ui";
import { formatDate, formatMoney } from "@pbss/lib";
import type { CustomerInvoice, CustomerInvoiceType } from "@pbss/types";

type TypeFilter = "All" | CustomerInvoiceType;

const columns: ColumnDef<CustomerInvoice>[] = [
  {
    accessorKey: "type",
    header: "Document Type",
    cell: ({ row }) => (
      <Badge variant={row.original.type === "Proforma Invoice" ? "info" : "secondary"}>
        {row.original.type === "Proforma Invoice" ? "Proforma" : "Tax"}
      </Badge>
    ),
    filterFn: (row, id, value) => value === undefined || row.getValue(id) === value,
  },
  {
    accessorKey: "number",
    header: "Invoice Number",
    cell: ({ row }) => (
      <span className="font-medium text-foreground">{row.original.number}</span>
    ),
  },
  {
    accessorKey: "postingDate",
    header: "Posting Date",
    cell: ({ row }) => (
      <span className="text-muted-foreground">{formatDate(row.original.postingDate)}</span>
    ),
  },
  {
    accessorKey: "dueDate",
    header: "Due Date",
    cell: ({ row }) => formatDate(row.original.dueDate),
  },
  {
    id: "totalBeforeTax",
    accessorFn: (r) => r.totalBeforeTax.amount,
    header: "Total Before Tax",
    cell: ({ row }) => (
      <span className="tabular-nums">{formatMoney(row.original.totalBeforeTax)}</span>
    ),
  },
  {
    id: "tax",
    accessorFn: (r) => r.tax.amount,
    header: "Tax",
    cell: ({ row }) => (
      <span className="tabular-nums text-muted-foreground">{formatMoney(row.original.tax)}</span>
    ),
  },
  {
    id: "balanceDue",
    accessorFn: (r) => r.balanceDue.amount,
    header: "Balance Due",
    cell: ({ row }) =>
      row.original.paid ? (
        <Badge variant="success">Paid</Badge>
      ) : (
        <span className="font-medium tabular-nums">{formatMoney(row.original.balanceDue)}</span>
      ),
  },
  {
    id: "actions",
    header: "",
    enableHiding: false,
    cell: ({ row }) => (
      <div className="flex justify-end">
        <Button
          variant="ghost"
          size="sm"
          onClick={(e) => {
            e.stopPropagation();
            toast.success("Downloading…", {
              description: `Preparing ${row.original.number} for download.`,
            });
          }}
        >
          <Download /> PDF
        </Button>
      </div>
    ),
  },
];

export function InvoicesTable({ data }: { data: CustomerInvoice[] }) {
  const [typeFilter, setTypeFilter] = useState<TypeFilter>("All");

  const filtered = useMemo(
    () => (typeFilter === "All" ? data : data.filter((i) => i.type === typeFilter)),
    [data, typeFilter],
  );

  return (
    <DataTable
      columns={columns}
      data={filtered}
      searchPlaceholder="Search by invoice number…"
      emptyIcon={Receipt}
      emptyTitle="No invoices"
      emptyDescription="Tax invoices and proforma invoices issued to you will appear here."
      toolbar={
        <Select value={typeFilter} onValueChange={(v) => setTypeFilter(v as TypeFilter)}>
          <SelectTrigger className="h-8 w-[150px]">
            <SelectValue placeholder="Type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="All">All types</SelectItem>
            <SelectItem value="Tax Invoice">Tax</SelectItem>
            <SelectItem value="Proforma Invoice">Proforma</SelectItem>
          </SelectContent>
        </Select>
      }
    />
  );
}

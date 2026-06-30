"use client";

import { useRouter } from "next/navigation";
import { FileText } from "lucide-react";
import {
  CountdownTimer,
  DataTable,
  StatusBadge,
  type ColumnDef,
} from "@pbss/ui";
import { formatDate } from "@pbss/lib";
import type { RfxEvent } from "@pbss/types";

const columns: ColumnDef<RfxEvent>[] = [
  {
    accessorKey: "reference",
    header: "Reference",
    cell: ({ row }) => (
      <span className="font-medium text-foreground">{row.original.reference}</span>
    ),
  },
  {
    accessorKey: "title",
    header: "Title",
    cell: ({ row }) => (
      <div className="min-w-0">
        <p className="line-clamp-1 font-medium">{row.original.title}</p>
        <p className="text-xs text-muted-foreground">{row.original.category}</p>
      </div>
    ),
  },
  {
    accessorKey: "type",
    header: "Type",
    cell: ({ row }) => <StatusBadge status={row.original.type} dot={false} />,
  },
  {
    accessorKey: "publishedAt",
    header: "Published",
    cell: ({ row }) => (
      <span className="text-muted-foreground">{formatDate(row.original.publishedAt)}</span>
    ),
  },
  {
    accessorKey: "closingAt",
    header: "Closing",
    cell: ({ row }) => <CountdownTimer deadline={row.original.closingAt} compact />,
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => <StatusBadge status={row.original.status} />,
    filterFn: (row, id, value) => value === undefined || row.getValue(id) === value,
  },
];

export function RfqTable({ data }: { data: RfxEvent[] }) {
  const router = useRouter();
  return (
    <DataTable
      columns={columns}
      data={data}
      searchPlaceholder="Search by reference, title…"
      onRowClick={(rfx) => router.push(`/rfq/${rfx.id}`)}
      emptyIcon={FileText}
      emptyTitle="No RFQs or tenders"
      emptyDescription="Invitations to quote and tender will appear here when published by the Exchange."
    />
  );
}

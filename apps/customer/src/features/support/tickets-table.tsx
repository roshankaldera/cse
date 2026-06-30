"use client";

import { useRouter } from "next/navigation";
import { LifeBuoy } from "lucide-react";
import {
  Badge,
  DataTable,
  StatusBadge,
  type ColumnDef,
} from "@pbss/ui";
import { formatRelative } from "@pbss/lib";
import type { SupportTicket, TicketPriority } from "@pbss/types";

const PRIORITY_VARIANT: Record<TicketPriority, "secondary" | "info" | "warning" | "destructive"> = {
  Low: "secondary",
  Medium: "info",
  High: "warning",
  Critical: "destructive",
};

const columns: ColumnDef<SupportTicket>[] = [
  {
    id: "ticketId",
    accessorFn: (r) => r.id,
    header: "Ticket ID",
    cell: ({ row }) => (
      <span className="font-medium text-foreground uppercase">{row.original.id}</span>
    ),
  },
  {
    accessorKey: "subject",
    header: "Subject",
    cell: ({ row }) => (
      <span className="line-clamp-1 max-w-xs font-medium">{row.original.subject}</span>
    ),
  },
  {
    accessorKey: "type",
    header: "Type",
    cell: ({ row }) => (
      <Badge variant="outline">{row.original.type}</Badge>
    ),
  },
  {
    accessorKey: "priority",
    header: "Priority",
    cell: ({ row }) => (
      <Badge variant={PRIORITY_VARIANT[row.original.priority]}>{row.original.priority}</Badge>
    ),
  },
  {
    accessorKey: "updatedAt",
    header: "Last Updated",
    cell: ({ row }) => (
      <span className="text-muted-foreground">{formatRelative(row.original.updatedAt)}</span>
    ),
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => <StatusBadge status={row.original.status} />,
    filterFn: (row, id, value) => value === undefined || row.getValue(id) === value,
  },
];

export function TicketsTable({ data }: { data: SupportTicket[] }) {
  const router = useRouter();
  return (
    <DataTable
      columns={columns}
      data={data}
      searchPlaceholder="Search by ticket ID, subject…"
      onRowClick={(t) => router.push(`/support/${t.id}`)}
      emptyIcon={LifeBuoy}
      emptyTitle="No support tickets"
      emptyDescription="Raise a ticket and your conversations with the CSE team will appear here."
    />
  );
}

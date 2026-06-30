import type { Metadata } from "next";
import Link from "next/link";
import { Plus } from "lucide-react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
  Button,
  PageHeader,
  StatCard,
} from "@pbss/ui";
import { supportTickets } from "@pbss/mock-data/customer";
import { TicketsTable } from "@/features/support/tickets-table";

export const metadata: Metadata = { title: "Support Tickets" };

export default function SupportPage() {
  const open = supportTickets.filter((t) => t.status !== "Resolved").length;
  const awaiting = supportTickets.filter((t) => t.status === "Pending Customer Action").length;
  const resolved = supportTickets.filter((t) => t.status === "Resolved").length;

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
                <BreadcrumbPage>Support Tickets</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        }
        title="Support Tickets"
        description="Raise support tickets and post-project inquiries, and track the CSE team's responses."
        actions={
          <Button asChild>
            <Link href="/support/new">
              <Plus /> New ticket
            </Link>
          </Button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Open tickets" value={String(open)} />
        <StatCard label="Awaiting your action" value={String(awaiting)} />
        <StatCard label="Resolved" value={String(resolved)} />
      </div>

      <TicketsTable data={supportTickets} />
    </div>
  );
}

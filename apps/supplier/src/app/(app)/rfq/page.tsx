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
import { rfxEvents } from "@pbss/mock-data/supplier";
import { RfqTable } from "@/features/rfq/rfq-table";

export const metadata: Metadata = { title: "RFQ & Tenders" };

const DAY = 86_400_000;

export default function RfqPage() {
  const active = rfxEvents.filter(
    (r) => r.status === "Invited" || r.status === "Draft Saved",
  ).length;
  const invited = rfxEvents.filter((r) => r.status === "Invited").length;
  const now = Date.now();
  const closingSoon = rfxEvents.filter((r) => {
    const ms = +new Date(r.closingAt) - now;
    return ms > 0 && ms < 7 * DAY;
  }).length;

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
                <BreadcrumbPage>RFQ &amp; Tenders</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        }
        title="RFQ & Tenders"
        description="Requests for quotation, information and proposals you have been invited to respond to."
      />

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Active events" value={String(active)} />
        <StatCard label="Open invitations" value={String(invited)} />
        <StatCard label="Closing this week" value={String(closingSoon)} />
      </div>

      <RfqTable data={rfxEvents} />
    </div>
  );
}

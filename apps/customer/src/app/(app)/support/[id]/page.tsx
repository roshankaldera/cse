import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, FileText, Paperclip, UserCog } from "lucide-react";
import {
  Avatar,
  AvatarFallback,
  Badge,
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  PageHeader,
  StatusBadge,
} from "@pbss/ui";
import { formatBytes, formatDateTime, initials } from "@pbss/lib";
import { currentCustomer, getSupportTicket, supportTickets } from "@pbss/mock-data/customer";
import { ReplyBox } from "@/features/support/reply-box";

export function generateStaticParams() {
  return supportTickets.map((t) => ({ id: t.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const ticket = getSupportTicket(id);
  return { title: ticket ? ticket.subject : "Support Ticket" };
}

export default async function TicketDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const ticket = getSupportTicket(id);
  if (!ticket) notFound();

  return (
    <div className="space-y-6">
      <PageHeader
        breadcrumbs={
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="/support">Support Tickets</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage className="uppercase">{ticket.id}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        }
        eyebrow={
          <span className="inline-flex flex-wrap items-center gap-2">
            <span className="uppercase">{ticket.id}</span>
            <StatusBadge status={ticket.status} />
            <Badge variant="outline">{ticket.type}</Badge>
            <Badge variant="secondary">{ticket.priority}</Badge>
          </span>
        }
        title={ticket.subject}
        description={
          ticket.relatedProject
            ? `Related project: ${ticket.relatedProject}`
            : "General support inquiry"
        }
        actions={
          <Button variant="outline" asChild>
            <Link href="/support">
              <ArrowLeft /> Back
            </Link>
          </Button>
        }
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Conversation</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {ticket.messages.map((message) => {
                const isCustomer = message.authorRole === "customer";
                return (
                  <div
                    key={message.id}
                    className={isCustomer ? "flex justify-end gap-3" : "flex justify-start gap-3"}
                  >
                    {!isCustomer && (
                      <Avatar className="size-8 shrink-0">
                        <AvatarFallback className="text-xs">
                          {initials(message.author)}
                        </AvatarFallback>
                      </Avatar>
                    )}
                    <div
                      className={
                        isCustomer
                          ? "max-w-[80%] rounded-2xl rounded-tr-sm bg-primary px-4 py-2.5 text-sm text-primary-foreground"
                          : "max-w-[80%] rounded-2xl rounded-tl-sm bg-muted px-4 py-2.5 text-sm text-foreground"
                      }
                    >
                      <p className="whitespace-pre-wrap">{message.body}</p>
                      <p
                        className={
                          isCustomer
                            ? "mt-1 text-[0.6875rem] text-primary-foreground/70"
                            : "mt-1 text-[0.6875rem] text-muted-foreground"
                        }
                      >
                        {message.author} · {formatDateTime(message.timestamp)}
                      </p>
                    </div>
                    {isCustomer && (
                      <Avatar className="size-8 shrink-0">
                        <AvatarFallback className="text-xs">
                          {initials(message.author)}
                        </AvatarFallback>
                      </Avatar>
                    )}
                  </div>
                );
              })}
            </CardContent>
          </Card>

          <ReplyBox
            authorName={currentCustomer.contactName}
            resolved={ticket.status === "Resolved"}
          />
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 pt-0 text-sm">
              <div className="flex items-center justify-between gap-2">
                <span className="text-muted-foreground">Status</span>
                <StatusBadge status={ticket.status} />
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-muted-foreground">Priority</span>
                <Badge variant="secondary">{ticket.priority}</Badge>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-muted-foreground">Type</span>
                <Badge variant="outline">{ticket.type}</Badge>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-muted-foreground">Opened</span>
                <span>{formatDateTime(ticket.createdAt)}</span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-muted-foreground">Updated</span>
                <span>{formatDateTime(ticket.updatedAt)}</span>
              </div>
              {ticket.assignee && (
                <div className="flex items-start gap-3 border-t border-border pt-3">
                  <span className="flex size-8 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                    <UserCog className="size-4" />
                  </span>
                  <div>
                    <p className="text-xs text-muted-foreground">Assigned to</p>
                    <p className="text-sm font-medium">{ticket.assignee}</p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <Paperclip className="size-4 text-muted-foreground" /> Attachments
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              {ticket.attachments.length === 0 ? (
                <p className="text-sm text-muted-foreground">No attachments on this ticket.</p>
              ) : (
                <ul className="space-y-2">
                  {ticket.attachments.map((file) => (
                    <li
                      key={file.id}
                      className="flex items-center gap-3 rounded-lg border border-border bg-card px-3 py-2.5"
                    >
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-md bg-accent text-accent-foreground">
                        <FileText className="size-4" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium">{file.name}</p>
                        <p className="text-xs text-muted-foreground">{formatBytes(file.size)}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

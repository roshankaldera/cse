"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Bell,
  CheckCheck,
  FileText,
  Receipt,
  ShoppingCart,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
  Button,
  Card,
  CardContent,
  EmptyState,
  PageHeader,
  Tabs,
  TabsList,
  TabsTrigger,
} from "@pbss/ui";
import { formatRelative } from "@pbss/lib";
import type { AppNotification } from "@pbss/types";
import { supplierNotifications } from "@pbss/mock-data";

const CATEGORY_ICON: Record<AppNotification["category"], LucideIcon> = {
  po: ShoppingCart,
  rfq: FileText,
  invoice: Receipt,
  payment: Wallet,
  quotation: FileText,
  order: ShoppingCart,
  ticket: Bell,
  system: Bell,
};

type Filter = "all" | "unread";

export default function NotificationsPage() {
  const [items, setItems] = useState<AppNotification[]>(supplierNotifications);
  const [filter, setFilter] = useState<Filter>("all");

  const unreadCount = items.filter((n) => !n.read).length;

  const visible = useMemo(
    () =>
      [...items]
        .filter((n) => (filter === "unread" ? !n.read : true))
        .sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt)),
    [items, filter],
  );

  function markAllRead() {
    setItems((prev) => prev.map((n) => ({ ...n, read: true })));
  }

  function markRead(id: string) {
    setItems((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  }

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
                <BreadcrumbPage>Notifications</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        }
        title="Notifications"
        description="Updates across your purchase orders, RFQs, invoices and payments."
        actions={
          <Button variant="outline" onClick={markAllRead} disabled={unreadCount === 0}>
            <CheckCheck /> Mark all read
          </Button>
        }
      />

      <Tabs value={filter} onValueChange={(v) => setFilter(v as Filter)}>
        <TabsList>
          <TabsTrigger value="all">All ({items.length})</TabsTrigger>
          <TabsTrigger value="unread">Unread ({unreadCount})</TabsTrigger>
        </TabsList>
      </Tabs>

      {visible.length === 0 ? (
        <EmptyState
          icon={Bell}
          title="You're all caught up"
          description="There are no notifications to show in this view."
        />
      ) : (
        <Card>
          <CardContent className="p-0">
            <ul className="divide-y divide-border">
              {visible.map((n) => {
                const Icon = CATEGORY_ICON[n.category];
                const Inner = (
                  <div className="flex items-start gap-3 px-5 py-4">
                    <span className="relative flex size-9 shrink-0 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                      <Icon className="size-4.5" />
                      {!n.read && (
                        <span className="absolute -right-0.5 -top-0.5 size-2.5 rounded-full bg-primary ring-2 ring-card" />
                      )}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                        <p
                          className={
                            n.read
                              ? "text-sm font-medium text-foreground"
                              : "text-sm font-semibold text-foreground"
                          }
                        >
                          {n.title}
                        </p>
                        <span className="text-xs text-muted-foreground">
                          {formatRelative(n.createdAt)}
                        </span>
                      </div>
                      <p className="mt-0.5 text-sm text-muted-foreground">
                        {n.description}
                      </p>
                    </div>
                  </div>
                );

                return (
                  <li key={n.id}>
                    {n.href ? (
                      <Link
                        href={n.href}
                        onClick={() => markRead(n.id)}
                        className="block transition-colors hover:bg-accent/40"
                      >
                        {Inner}
                      </Link>
                    ) : (
                      <button
                        type="button"
                        onClick={() => markRead(n.id)}
                        className="block w-full text-left transition-colors hover:bg-accent/40"
                      >
                        {Inner}
                      </button>
                    )}
                  </li>
                );
              })}
            </ul>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { LucideIcon } from "lucide-react";
import { Menu, PanelLeftClose, PanelLeft, Search } from "lucide-react";
import type { AppNotification } from "@pbss/types";
import { cn } from "../../lib/utils";
import { Button } from "../button";
import { ScrollArea } from "../scroll-area";
import { Sheet, SheetContent, SheetTitle } from "../sheet";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "../tooltip";
import { StatusBadge } from "../status-badge";
import { ThemeToggle } from "../theme";
import { NotificationsPanel } from "./notifications-panel";
import { ProfileMenu, type ShellUser } from "./profile-menu";
import { useCommandPalette } from "./command-palette";

export interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
  badge?: string | number;
  /** Match nested routes (default true for non-root). */
  exact?: boolean;
}

export interface NavGroup {
  label?: string;
  items: NavItem[];
}

export interface ShellBranding {
  name: string;
  subtitle?: string;
  mark?: React.ReactNode;
  homeHref?: string;
}

export interface AppShellProps {
  branding: ShellBranding;
  nav: NavGroup[];
  user: ShellUser;
  notifications: AppNotification[];
  children: React.ReactNode;
}

function isActive(pathname: string, item: NavItem) {
  if (item.exact ?? item.href === "/") return pathname === item.href;
  return pathname === item.href || pathname.startsWith(`${item.href}/`);
}

function Brand({
  branding,
  collapsed,
}: {
  branding: ShellBranding;
  collapsed?: boolean;
}) {
  return (
    <Link
      href={branding.homeHref ?? "/"}
      className="flex items-center gap-2.5 overflow-hidden"
    >
      <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-soft">
        {branding.mark ?? (
          <span className="text-sm font-bold">{branding.name.charAt(0)}</span>
        )}
      </span>
      {!collapsed && (
        <span className="min-w-0">
          <span className="block truncate text-sm font-semibold leading-tight text-sidebar-foreground">
            {branding.name}
          </span>
          {branding.subtitle && (
            <span className="block truncate text-xs text-muted-foreground">
              {branding.subtitle}
            </span>
          )}
        </span>
      )}
    </Link>
  );
}

function SidebarNav({
  nav,
  collapsed,
  onNavigate,
}: {
  nav: NavGroup[];
  collapsed?: boolean;
  onNavigate?: () => void;
}) {
  const pathname = usePathname();
  return (
    <nav className="flex flex-col gap-5 px-3 py-4">
      {nav.map((group, gi) => (
        <div key={gi} className="flex flex-col gap-1">
          {group.label && !collapsed && (
            <p className="px-3 pb-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground/70">
              {group.label}
            </p>
          )}
          {group.items.map((item) => {
            const active = isActive(pathname, item);
            const Icon = item.icon;
            const link = (
              <Link
                key={item.href}
                href={item.href}
                onClick={onNavigate}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "group/navitem relative flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  collapsed && "justify-center px-0",
                  active
                    ? "bg-sidebar-accent text-sidebar-accent-foreground"
                    : "text-sidebar-foreground/80 hover:bg-sidebar-accent/60 hover:text-sidebar-foreground",
                )}
              >
                {active && (
                  <span className="absolute inset-y-1.5 left-0 w-1 rounded-full bg-primary" />
                )}
                <Icon
                  className={cn(
                    "size-4.5 shrink-0",
                    active ? "text-primary" : "text-muted-foreground",
                  )}
                />
                {!collapsed && <span className="flex-1 truncate">{item.label}</span>}
                {!collapsed && item.badge !== undefined && (
                  <StatusBadge tone="info" dot={false} className="px-1.5 py-0">
                    {item.badge}
                  </StatusBadge>
                )}
              </Link>
            );
            return collapsed ? (
              <Tooltip key={item.href} delayDuration={0}>
                <TooltipTrigger asChild>{link}</TooltipTrigger>
                <TooltipContent side="right">{item.label}</TooltipContent>
              </Tooltip>
            ) : (
              link
            );
          })}
        </div>
      ))}
    </nav>
  );
}

export function AppShell({
  branding,
  nav,
  user,
  notifications,
  children,
}: AppShellProps) {
  const [collapsed, setCollapsed] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const { open: openCommand } = useCommandPalette();

  return (
    <TooltipProvider delayDuration={300}>
      <div className="min-h-screen bg-background">
        {/* Desktop sidebar */}
        <aside
          className={cn(
            "fixed inset-y-0 left-0 z-30 hidden flex-col border-r border-sidebar-border bg-sidebar transition-[width] duration-200 md:flex",
            collapsed ? "w-[76px]" : "w-64",
          )}
        >
          <div
            className={cn(
              "flex h-16 items-center border-b border-sidebar-border px-4",
              collapsed && "justify-center px-0",
            )}
          >
            <Brand branding={branding} collapsed={collapsed} />
          </div>
          <ScrollArea className="flex-1">
            <SidebarNav nav={nav} collapsed={collapsed} />
          </ScrollArea>
          <div className="border-t border-sidebar-border p-3">
            {collapsed ? (
              <div className="flex justify-center">
                <ProfileMenu user={user} />
              </div>
            ) : (
              <ProfileMenu user={user} variant="sidebar" />
            )}
          </div>
        </aside>

        {/* Mobile sidebar */}
        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetContent side="left" className="w-72 p-0">
            <SheetTitle className="sr-only">Navigation</SheetTitle>
            <div className="flex h-16 items-center border-b border-sidebar-border px-4">
              <Brand branding={branding} />
            </div>
            <ScrollArea className="h-[calc(100vh-9rem)]">
              <SidebarNav nav={nav} onNavigate={() => setMobileOpen(false)} />
            </ScrollArea>
            <div className="border-t border-sidebar-border p-3">
              <ProfileMenu user={user} variant="sidebar" />
            </div>
          </SheetContent>
        </Sheet>

        {/* Main column */}
        <div className={cn("transition-[padding] duration-200", collapsed ? "md:pl-[76px]" : "md:pl-64")}>
          <header className="sticky top-0 z-20 flex h-16 items-center gap-2 border-b border-border bg-background/80 px-4 backdrop-blur-md sm:px-6">
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation"
            >
              <Menu />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="hidden text-muted-foreground md:inline-flex"
              onClick={() => setCollapsed((c) => !c)}
              aria-label="Toggle sidebar"
            >
              {collapsed ? <PanelLeft /> : <PanelLeftClose />}
            </Button>

            <button
              type="button"
              onClick={openCommand}
              className="group flex h-9 flex-1 items-center gap-2 rounded-lg border border-border bg-card px-3 text-sm text-muted-foreground shadow-soft transition-colors hover:border-primary/30 hover:text-foreground sm:max-w-xs"
            >
              <Search className="size-4" />
              <span className="flex-1 text-left">Search…</span>
              <kbd className="hidden items-center gap-0.5 rounded border border-border bg-muted px-1.5 font-mono text-[10px] text-muted-foreground sm:inline-flex">
                ⌘K
              </kbd>
            </button>

            <div className="ml-auto flex items-center gap-0.5">
              <NotificationsPanel notifications={notifications} />
              <ThemeToggle />
            </div>
            <div className="md:hidden">
              <ProfileMenu user={user} />
            </div>
          </header>

          <main className="px-4 py-6 sm:px-6 lg:px-8">
            <div className="mx-auto w-full max-w-7xl">{children}</div>
          </main>
        </div>
      </div>
    </TooltipProvider>
  );
}

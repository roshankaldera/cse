"use client";

import * as React from "react";
import Link from "next/link";
import {
  ChevronsUpDown,
  LifeBuoy,
  LogOut,
  Settings,
  UserRound,
} from "lucide-react";
import { initials } from "@pbss/lib";
import { cn } from "../../lib/utils";
import { Avatar, AvatarFallback } from "../avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../dropdown-menu";

export interface ShellUser {
  name: string;
  email: string;
  role?: string;
  settingsHref?: string;
  profileHref?: string;
  helpHref?: string;
}

export function ProfileMenu({
  user,
  variant = "topbar",
}: {
  user: ShellUser;
  variant?: "topbar" | "sidebar";
}) {
  const avatar = (
    <Avatar className="size-8 border border-border">
      <AvatarFallback className="bg-primary/10 text-xs font-semibold text-primary">
        {initials(user.name)}
      </AvatarFallback>
    </Avatar>
  );

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        {variant === "sidebar" ? (
          <button
            type="button"
            className="flex w-full items-center gap-2.5 rounded-lg border border-transparent px-2 py-2 text-left transition-colors hover:bg-sidebar-accent"
          >
            {avatar}
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-medium text-sidebar-foreground">
                {user.name}
              </span>
              <span className="block truncate text-xs text-muted-foreground">
                {user.email}
              </span>
            </span>
            <ChevronsUpDown className="size-4 text-muted-foreground" />
          </button>
        ) : (
          <button
            type="button"
            className="rounded-full outline-none ring-offset-background focus-visible:ring-2 focus-visible:ring-ring"
            aria-label="Open profile menu"
          >
            {avatar}
          </button>
        )}
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        className={cn("w-60", variant === "sidebar" && "mb-1")}
      >
        <DropdownMenuLabel className="flex items-center gap-3 py-2">
          {avatar}
          <div className="min-w-0">
            <p className="truncate text-sm font-medium">{user.name}</p>
            {user.role && (
              <p className="truncate text-xs font-normal text-muted-foreground">
                {user.role}
              </p>
            )}
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        {user.profileHref && (
          <DropdownMenuItem asChild>
            <Link href={user.profileHref}>
              <UserRound /> Profile
            </Link>
          </DropdownMenuItem>
        )}
        {user.settingsHref && (
          <DropdownMenuItem asChild>
            <Link href={user.settingsHref}>
              <Settings /> Settings
            </Link>
          </DropdownMenuItem>
        )}
        {user.helpHref && (
          <DropdownMenuItem asChild>
            <Link href={user.helpHref}>
              <LifeBuoy /> Help &amp; support
            </Link>
          </DropdownMenuItem>
        )}
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link href="/login" className="text-destructive focus:text-destructive">
            <LogOut /> Sign out
          </Link>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

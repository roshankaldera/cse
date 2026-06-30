"use client";

import { AppShell, CommandPaletteProvider } from "@pbss/ui";
import { supplierNotifications } from "@pbss/mock-data";
import {
  supplierBranding,
  supplierCommands,
  supplierNav,
  supplierUser,
} from "@/config/shell";

export function AppChrome({ children }: { children: React.ReactNode }) {
  return (
    <CommandPaletteProvider actions={supplierCommands}>
      <AppShell
        branding={supplierBranding}
        nav={supplierNav}
        user={supplierUser}
        notifications={supplierNotifications}
      >
        {children}
      </AppShell>
    </CommandPaletteProvider>
  );
}

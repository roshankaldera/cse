"use client";

import { AppShell, CommandPaletteProvider } from "@pbss/ui";
import { customerNotifications } from "@pbss/mock-data";
import {
  customerBranding,
  customerCommands,
  customerNav,
  customerUser,
} from "@/config/shell";

export function AppChrome({ children }: { children: React.ReactNode }) {
  return (
    <CommandPaletteProvider actions={customerCommands}>
      <AppShell
        branding={customerBranding}
        nav={customerNav}
        user={customerUser}
        notifications={customerNotifications}
      >
        {children}
      </AppShell>
    </CommandPaletteProvider>
  );
}

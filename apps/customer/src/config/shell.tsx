import {
  FileText,
  LayoutDashboard,
  LifeBuoy,
  Plus,
  Receipt,
  Settings,
  ShoppingCart,
  Wallet,
} from "lucide-react";
import type { CommandAction, NavGroup, ShellUser } from "@pbss/ui";
import { currentCustomer } from "@pbss/mock-data/customer";

export const customerBranding = {
  name: "CSE Customer Portal",
  subtitle: "Colombo Stock Exchange",
  homeHref: "/",
};

export const customerNav: NavGroup[] = [
  {
    items: [{ label: "Dashboard", href: "/", icon: LayoutDashboard, exact: true }],
  },
  {
    label: "Sales",
    items: [
      { label: "Quotations", href: "/quotations", icon: FileText },
      { label: "Orders", href: "/orders", icon: ShoppingCart },
    ],
  },
  {
    label: "Billing",
    items: [
      { label: "Invoices", href: "/invoices", icon: Receipt },
      { label: "Advance Payments", href: "/advance-payments", icon: Wallet },
    ],
  },
  {
    label: "Support",
    items: [
      { label: "Support Tickets", href: "/support", icon: LifeBuoy },
    ],
  },
  {
    label: "Account",
    items: [
      { label: "Settings", href: "/settings", icon: Settings },
    ],
  },
];

export const customerUser: ShellUser = {
  name: currentCustomer.companyName,
  email: currentCustomer.email,
  role: `Listed Company · ${currentCustomer.ticker}`,
  settingsHref: "/settings",
  helpHref: "/support",
};

export const customerCommands: CommandAction[] = [
  { id: "dashboard", label: "Go to Dashboard", group: "Navigation", icon: LayoutDashboard, href: "/" },
  { id: "quotations", label: "Quotations", group: "Navigation", icon: FileText, href: "/quotations" },
  { id: "orders", label: "Orders", group: "Navigation", icon: ShoppingCart, href: "/orders" },
  { id: "invoices", label: "Invoices", group: "Navigation", icon: Receipt, href: "/invoices" },
  { id: "advance-payments", label: "Advance Payments", group: "Navigation", icon: Wallet, href: "/advance-payments" },
  { id: "support", label: "Support Tickets", group: "Navigation", icon: LifeBuoy, href: "/support" },
  { id: "settings", label: "Settings", group: "Navigation", icon: Settings, href: "/settings" },
  { id: "new-ticket", label: "Raise a support ticket", group: "Actions", icon: Plus, href: "/support/new", keywords: "create inquiry help post-project" },
  { id: "view-quotations", label: "Review pending quotations", group: "Actions", icon: FileText, href: "/quotations", keywords: "approve reject sales" },
];

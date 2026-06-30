import {
  Banknote,
  Building2,
  FileText,
  LayoutDashboard,
  Plus,
  Receipt,
  Settings,
  ShoppingCart,
  UploadCloud,
} from "lucide-react";
import type { CommandAction, NavGroup, ShellUser } from "@pbss/ui";
import { currentSupplier } from "@pbss/mock-data/supplier";

export const supplierBranding = {
  name: "CSE Supplier Portal",
  subtitle: "Colombo Stock Exchange",
  homeHref: "/",
};

export const supplierNav: NavGroup[] = [
  {
    items: [{ label: "Dashboard", href: "/", icon: LayoutDashboard, exact: true }],
  },
  {
    label: "Procurement",
    items: [
      { label: "Purchase Orders", href: "/purchase-orders", icon: ShoppingCart },
      { label: "RFQ & Tenders", href: "/rfq", icon: FileText },
    ],
  },
  {
    label: "Finance",
    items: [
      { label: "Invoices & Payments", href: "/invoices", icon: Receipt },
    ],
  },
  {
    label: "Account",
    items: [
      { label: "Company Profile", href: "/profile", icon: Building2 },
      { label: "Settings", href: "/settings", icon: Settings },
    ],
  },
];

export const supplierUser: ShellUser = {
  name: currentSupplier.legalName,
  email: currentSupplier.email,
  role: `Supplier · ${currentSupplier.code}`,
  profileHref: "/profile",
  settingsHref: "/settings",
};

export const supplierCommands: CommandAction[] = [
  { id: "dashboard", label: "Go to Dashboard", group: "Navigation", icon: LayoutDashboard, href: "/" },
  { id: "pos", label: "Purchase Orders", group: "Navigation", icon: ShoppingCart, href: "/purchase-orders" },
  { id: "rfq", label: "RFQ & Tenders", group: "Navigation", icon: FileText, href: "/rfq" },
  { id: "invoices", label: "Invoices & Payments", group: "Navigation", icon: Receipt, href: "/invoices" },
  { id: "profile", label: "Company Profile", group: "Navigation", icon: Building2, href: "/profile" },
  { id: "new-invoice", label: "Submit an Invoice", group: "Actions", icon: Plus, href: "/invoices?new=1", keywords: "create add bill" },
  { id: "new-quote", label: "Respond to an RFQ", group: "Actions", icon: UploadCloud, href: "/rfq" },
  { id: "banking", label: "Update Banking Details", group: "Actions", icon: Banknote, href: "/profile?tab=banking" },
];

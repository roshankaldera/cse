"use client";

import { useState } from "react";
import { Bell, KeyRound, ShieldCheck, Smartphone } from "lucide-react";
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
  CardHeader,
  CardTitle,
  Checkbox,
  Input,
  Label,
  PageHeader,
  Separator,
  StatusBadge,
  toast,
} from "@pbss/ui";
import { currentCustomer } from "@pbss/mock-data/customer";

const NOTIFICATION_PREFS = [
  { id: "quotations", label: "New quotations", description: "When a new quotation is issued for your review." },
  { id: "orders", label: "Order updates", description: "Status changes as your orders progress to delivery." },
  { id: "invoices", label: "Invoices & payments", description: "New invoices, due-date reminders and payment confirmations." },
  { id: "support", label: "Support replies", description: "When the CSE team replies to one of your tickets." },
] as const;

export default function SettingsPage() {
  const [prefs, setPrefs] = useState<Record<string, boolean>>({
    quotations: true,
    orders: true,
    invoices: true,
    support: true,
  });
  const [mfaEnabled, setMfaEnabled] = useState(true);

  function toggle(id: string, value: boolean) {
    setPrefs((prev) => ({ ...prev, [id]: value }));
    toast.success("Preference updated", {
      description: `Notifications for "${NOTIFICATION_PREFS.find((p) => p.id === id)?.label}" ${value ? "enabled" : "disabled"}.`,
    });
  }

  function saveProfile(e: React.FormEvent) {
    e.preventDefault();
    toast.success("Contact details saved");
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
                <BreadcrumbPage>Settings</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        }
        title="Settings"
        description="Manage your contact details, notification preferences and account security."
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Company contact</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={saveProfile} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="company">Company name</Label>
                  <Input id="company" defaultValue={currentCustomer.companyName} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="ticker">Ticker</Label>
                  <Input id="ticker" defaultValue={currentCustomer.ticker} disabled />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="contact">Primary contact</Label>
                  <Input id="contact" defaultValue={currentCustomer.contactName} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone</Label>
                  <Input id="phone" defaultValue={currentCustomer.phone} />
                </div>
                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" defaultValue={currentCustomer.email} />
                </div>
              </div>
              <div className="flex justify-end">
                <Button type="submit">Save changes</Button>
              </div>
            </form>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <ShieldCheck className="size-4 text-muted-foreground" /> Security
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 pt-0 text-sm">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <span className="flex size-8 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                  <Smartphone className="size-4" />
                </span>
                <div>
                  <p className="font-medium">Multi-factor authentication</p>
                  <p className="text-xs text-muted-foreground">
                    One-time codes via the CSE SMS gateway.
                  </p>
                </div>
              </div>
              <StatusBadge tone={mfaEnabled ? "success" : "warning"}>
                {mfaEnabled ? "On" : "Off"}
              </StatusBadge>
            </div>
            <Button
              variant="outline"
              size="sm"
              className="w-full"
              onClick={() => {
                setMfaEnabled((v) => !v);
                toast.success(mfaEnabled ? "MFA disabled" : "MFA enabled");
              }}
            >
              {mfaEnabled ? "Disable MFA" : "Enable MFA"}
            </Button>
            <Separator />
            <div className="flex items-start gap-3">
              <span className="flex size-8 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                <KeyRound className="size-4" />
              </span>
              <div>
                <p className="font-medium">Password</p>
                <p className="text-xs text-muted-foreground">Last changed 42 days ago.</p>
              </div>
            </div>
            <Button
              variant="outline"
              size="sm"
              className="w-full"
              onClick={() => toast.success("Password reset link sent")}
            >
              Change password
            </Button>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bell className="size-4 text-muted-foreground" /> Notification preferences
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-1 pt-0">
          {NOTIFICATION_PREFS.map((pref, i) => (
            <div key={pref.id}>
              {i > 0 && <Separator />}
              <div className="flex items-center justify-between gap-4 py-3.5">
                <div className="space-y-0.5">
                  <Label htmlFor={`pref-${pref.id}`} className="font-medium">
                    {pref.label}
                  </Label>
                  <p className="text-xs text-muted-foreground">{pref.description}</p>
                </div>
                <Checkbox
                  id={`pref-${pref.id}`}
                  checked={prefs[pref.id]}
                  onCheckedChange={(v) => toggle(pref.id, v === true)}
                />
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}

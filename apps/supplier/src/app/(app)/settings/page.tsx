"use client";

import { useState } from "react";
import { Bell, KeyRound, Palette, ShieldCheck } from "lucide-react";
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
  Label,
  PageHeader,
  Separator,
  Switch,
  toast,
} from "@pbss/ui";

interface PrefRow {
  key: string;
  label: string;
  description: string;
}

const NOTIFICATION_ROWS: PrefRow[] = [
  { key: "po", label: "Purchase orders", description: "New and updated purchase orders issued to you." },
  { key: "rfq", label: "RFQ & tenders", description: "Invitations to quote and closing reminders." },
  { key: "payments", label: "Payments", description: "Invoice approvals, rejections and payment confirmations." },
];

const CHANNELS = ["email", "sms", "inApp"] as const;
type Channel = (typeof CHANNELS)[number];
const CHANNEL_LABEL: Record<Channel, string> = {
  email: "Email",
  sms: "SMS",
  inApp: "In-app",
};

type PrefState = Record<string, Record<Channel, boolean>>;

const initialPrefs: PrefState = {
  po: { email: true, sms: false, inApp: true },
  rfq: { email: true, sms: true, inApp: true },
  payments: { email: true, sms: false, inApp: true },
};

export default function SettingsPage() {
  const [prefs, setPrefs] = useState<PrefState>(initialPrefs);
  const [mfa, setMfa] = useState(true);

  function toggle(row: string, channel: Channel) {
    setPrefs((prev) => {
      const current = prev[row] ?? { email: false, sms: false, inApp: false };
      return { ...prev, [row]: { ...current, [channel]: !current[channel] } };
    });
  }

  function save() {
    toast.success("Settings saved", {
      description: "Your notification preferences have been updated.",
    });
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
        description="Manage your notification preferences, security and appearance."
      />

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bell className="size-4 text-muted-foreground" /> Notification preferences
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="hidden grid-cols-[1fr_repeat(3,4rem)] items-center gap-4 sm:grid">
            <span />
            {CHANNELS.map((c) => (
              <span key={c} className="text-center text-xs font-medium text-muted-foreground">
                {CHANNEL_LABEL[c]}
              </span>
            ))}
          </div>
          {NOTIFICATION_ROWS.map((row, i) => (
            <div key={row.key}>
              {i > 0 && <Separator className="mb-4" />}
              <div className="grid grid-cols-1 items-center gap-4 sm:grid-cols-[1fr_repeat(3,4rem)]">
                <div>
                  <p className="text-sm font-medium">{row.label}</p>
                  <p className="text-xs text-muted-foreground">{row.description}</p>
                </div>
                {CHANNELS.map((c) => (
                  <div key={c} className="flex items-center gap-2 sm:justify-center">
                    <Switch
                      checked={prefs[row.key]?.[c] ?? false}
                      onCheckedChange={() => toggle(row.key, c)}
                      aria-label={`${row.label} ${CHANNEL_LABEL[c]}`}
                    />
                    <span className="text-xs text-muted-foreground sm:hidden">
                      {CHANNEL_LABEL[c]}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
          <div className="flex justify-end">
            <Button onClick={save}>Save preferences</Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ShieldCheck className="size-4 text-muted-foreground" /> Security
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="flex items-center gap-2 text-sm font-medium">
                <KeyRound className="size-4 text-muted-foreground" /> Multi-factor authentication
              </p>
              <p className="text-xs text-muted-foreground">
                Require a one-time code at sign-in for added protection.
              </p>
            </div>
            <Switch
              checked={mfa}
              onCheckedChange={(v) => {
                setMfa(v);
                toast.success(v ? "MFA enabled" : "MFA disabled");
              }}
              aria-label="Multi-factor authentication"
            />
          </div>
          <Separator />
          <div className="flex items-center justify-between gap-4">
            <div>
              <Label className="text-sm font-medium">Password</Label>
              <p className="text-xs text-muted-foreground">
                Last changed 3 months ago.
              </p>
            </div>
            <Button
              variant="outline"
              onClick={() =>
                toast.success("Password reset link sent", {
                  description: "Check your inbox to complete the change.",
                })
              }
            >
              Change password
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Palette className="size-4 text-muted-foreground" /> Appearance
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            Theme follows your system preference. Use the theme toggle in the top bar to switch
            between light and dark modes.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

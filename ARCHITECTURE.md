# PBSS Portals — Architecture & Implementation Plan

Shared plan for the **Supplier Portal** and **Customer Portal** prototypes for the Colombo Stock Exchange (CSE). Frontend-only demos on mock data, built to look production-grade. Structured as a **monorepo** so both apps share one design system, type layer, and mock-data layer (no duplication).

> Status: **plan — awaiting approval before scaffolding code.** This doc is the design artifact the spec asks for (architecture, IA, navigation, component library, folder structure, design system, page/component lists, roadmap).

---

## 1. Repo structure (monorepo)

pnpm workspaces + Turborepo. Root moves up to `PBSS/`.

```
PBSS/
├─ apps/
│  ├─ supplier/                 # Next.js 15 app — vendor-facing (C12.x)
│  └─ customer/                 # Next.js 15 app — listed-company-facing (H.x)
├─ packages/
│  ├─ ui/                       # shared design system (shadcn/ui + composed components)
│  ├─ lib/                      # formatters, utils, shared hooks
│  ├─ types/                    # shared + SAP B1-aligned domain types
│  ├─ mock-data/                # seed data + generators (realistic SL/intl)
│  └─ config/                   # shared tsconfig, eslint, tailwind preset, prettier
├─ docs/                        # the requirement specs (moved from current READMEs)
├─ turbo.json
├─ pnpm-workspace.yaml
└─ package.json
```

Each app keeps the spec's feature-based layout internally:
```
apps/<app>/
├─ app/                  # App Router routes (route groups for auth vs shell)
├─ features/             # one folder per module (table cols, forms, schemas, views)
├─ hooks/  providers/  constants/  styles/
```

Run: `pnpm dev` (both) · `pnpm --filter supplier dev` (one).

---

## 2. Design system (`packages/ui`)

Built **first** — both apps compose from it. shadcn/ui with CSS-variable theming.

- **Color** — enterprise neutral (slate) base + a single refined primary (deep indigo/navy) and a muted accent. Semantic tokens for status. Full **light + dark** via `next-themes`. No bright colors, no cheap gradients; glassmorphism only on overlays.
- **Typography** — Geist (or Inter + Inter Tight for headings). Large, confident headings; generous line-height.
- **Spacing / radius / shadow** — 4px spacing scale; soft radius (~0.625rem); layered, low-opacity shadows for the "expensive" feel.
- **Status color map** — single source of truth: PO (`Open / Partially Received / Closed / Cancelled`), RFQ (`Invited / Draft Saved / Submitted / Closed`), Payment (`Pending Approval / Approved / Paid / Rejected`), Order, Ticket, etc. → badge + tracker variants.

---

## 3. Reusable component library

**Primitives (shadcn):** Button, Input, Textarea, Select, Checkbox, RadioGroup, Switch, Label, Card, Dialog, Sheet, DropdownMenu, Popover, Tooltip, Tabs, Accordion, Badge, Avatar, Separator, ScrollArea, Skeleton, Progress, Breadcrumb, Calendar, Command (cmdk), Sonner (toasts).

**Composed (the value layer):**
- `AppShell` — responsive sidebar + topbar layout
- `Sidebar` (collapsible) · `Topbar` (global search, ⌘K trigger, notifications, theme switch, profile menu)
- `CommandPalette` (Ctrl/⌘+K)
- `DataTable` — TanStack Table wrapper: sort, filter, pagination, column visibility, row actions, skeleton + empty state
- `PageHeader` (title + breadcrumbs + actions) · `StatCard` / `KpiCard`
- `StatusBadge` · `StatusTracker` (step progress bar for payment/order flow) · `Timeline`
- `FileDropzone` (PDF/JPEG ≤5MB, mocked upload with progress)
- RHF+Zod form fields: `TextField`, `SelectField`, `DateField`, `FileField`, `FormSection`
- `ConfirmDialog` / `Modal` · `EmptyState` · `CountdownTimer` (RFQ deadlines)
- `Chart` wrappers (area/bar/donut) for dashboards
- `NotificationsPanel` · `ThemeToggle` · `ProfileMenu`

---

## 4. Data layer (`packages/types` + `packages/mock-data`)

| Domain | SAP B1 anchor |
|---|---|
| Supplier / Customer | `OCRD` (CardCode, CardName, LicTradNum, GroupCode) |
| Contacts | `OCPR` · Addresses `CRD1` · Banking `ODBK`/`DSC1` |
| Purchase Order | `OPOR` / `POR1` |
| AP Invoice | `OPCH` / `PCH1` (NumAtCard, DocTotal) |
| Sales Quotation / Order | `OQUT` / `ORDR` (customer app) |
| Down-payment | `ODPI` · Tickets (Service module) · Attachments `OATC` |

Mock data: realistic Sri Lankan + international vendors (e.g. *Ceylon Logistics & Supplies (Pvt) Ltd*, code `V10294`, PO `PO-2026-00842`), **LKR**, 2026 dates. A mock `SessionProvider` fakes the logged-in supplier/customer (no real auth).

---

## 5. Pages & navigation

**Supplier (C12.x)** — public: `/login`, `/register`; flow: `/onboarding` (doc upload); shell: `/` dashboard, `/profile` (General · Contacts · Addresses · Banking tabs), `/purchase-orders` + `/[id]`, `/rfq` + `/[id]` (quotation submission), `/invoices` (submit + tracking) + `/[id]`, `/notifications`, `/settings`.

**Customer (H.x)** — public: `/login` → `/mfa`; shell: `/` dashboard, `/quotations` + `/[id]` (approve/reject), `/orders` + `/[id]` (status tracker), `/invoices` (+ proforma, download), `/support` + `/new` + `/[id]`, `/advance-payments` (acknowledge + proof upload), `/notifications`.

---

## 6. Roadmap (module by module — verify quality/UI/responsive/a11y/reuse after each)

- **Phase 0 — Scaffold:** pnpm workspaces + Turbo, shared config package, `shadcn init` in `packages/ui`, both app shells boot.
- **Phase 1 — Design system + AppShell** in `packages/ui` (tokens, theme, layout, DataTable, StatusBadge, form fields, FileDropzone, CommandPalette).
- **Phase 2 — Types + mock-data** packages.
- **Phase 3 — Supplier app** modules 1→6.
- **Phase 4 — Customer app** modules 1→6.
- **Phase 5 — Polish:** Framer Motion micro-interactions, skeletons/empty states everywhere, responsive + a11y pass, landing/portal switcher.

---

## 7. Additions beyond the mandated stack (need sign-off)

The spec says "use ONLY" the listed libraries, but a few are required to meet the feature list and aren't in it. All are standard, free, and shadcn-native:

- **Turborepo + pnpm** — monorepo tooling
- **next-themes** — light/dark switch (explicitly required)
- **Recharts** (via shadcn `chart`) — charts/statistics (required; no chart lib was listed)
- **sonner** (toasts) + **cmdk** (⌘K) — both ship with shadcn/ui
- **date-fns** — used by the shadcn date picker
- A web font (**Geist** or **Inter**)

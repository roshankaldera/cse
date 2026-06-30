# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A **pnpm + Turborepo monorepo** holding two **frontend-only prototypes** for the **Colombo Stock Exchange (CSE)**, built to be shown in a sales demo:

- **Supplier Portal** (`apps/supplier`) — vendor-facing, feature codes **C12.x**. Spec: [docs/supplier-spec.md](docs/supplier-spec.md).
- **Customer Portal** (`apps/customer`) — listed-company-facing, feature codes **H.x**. Spec: [docs/customer-spec.md](docs/customer-spec.md).

The specs read like prompts but are the **authoritative requirements docs**. The shared design/IA/roadmap plan is in [ARCHITECTURE.md](ARCHITECTURE.md).

## Hard constraints (non-negotiable, from the specs)

- **No backend, no auth server, no database, no API calls, no localStorage.** Everything runs on hardcoded mock data while *appearing* to be a real production system. All "writes" are simulated: show a `toast` and update local React state.
- **Mandated stack only:** Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS (v4) · shadcn-style components · Lucide · TanStack Table · React Hook Form · Zod · Framer Motion. Signed-off additions: Turborepo/pnpm, next-themes, Recharts, sonner, cmdk, date-fns, tw-animate-css, Inter (web font).
- **Strong typing — no `any`.** Reuse the shared components/hooks; avoid duplication. The demo rides on UI/UX polish (target Linear / Stripe / Vercel / SAP Fiori).

## Layout

```
PBSS/
├─ apps/
│  ├─ supplier/   # Next.js app, port 3001 — C12.x
│  └─ customer/   # Next.js app, port 3002 — H.x (teal accent)
├─ packages/
│  ├─ ui/         # @pbss/ui — design system: tokens (globals.css), primitives, composed (DataTable, StatusBadge, AppShell, charts, forms…)
│  ├─ lib/        # @pbss/lib — formatters (formatMoney/formatDate…), status→tone map, hooks
│  ├─ types/      # @pbss/types — SAP-B1-aligned domain types (common/supplier/customer)
│  ├─ mock-data/  # @pbss/mock-data — believable seed data (LKR, 2026, real-looking SL entities)
│  └─ config/     # @pbss/config — shared tsconfig bases
└─ docs/          # the requirement specs
```

Each app uses `src/app` (route groups `(auth)` and `(app)`), `src/features/<module>` (one folder per module: client table + forms), `src/config/shell.tsx` (nav/commands/user), `src/components/app-chrome.tsx` (client wrapper around `AppShell`).

## Commands

From the repo root (Turbo orchestrates both apps):
- `pnpm install` — install (the sandbox network is slow; if a large binary times out, just re-run — pnpm's content-addressed store resumes).
- `pnpm dev` — run both apps · `pnpm dev:supplier` / `pnpm dev:customer` — one (ports 3001 / 3002).
- `pnpm build` · `pnpm lint` · `pnpm typecheck` — all via `turbo run`. Single app: `pnpm --filter supplier <script>`.

## Architecture notes that aren't obvious from one file

- **Design tokens** live once in `packages/ui/src/styles/globals.css` (Tailwind v4 `@theme`, oklch, light+dark, semantic `success/warning/info/pending`, chart + sidebar tokens). Each app's `src/app/globals.css` does `@import "@pbss/ui/globals.css"` then overrides `--primary` etc. (supplier=indigo, customer=teal). The file `@source "../"` so Tailwind scans the ui package (it lives in node_modules via the workspace symlink and is otherwise skipped).
- **Status colors are centralized:** `STATUS_TONES`/`toneFor` in `@pbss/lib` map every domain status string → a tone; `<StatusBadge status="...">` resolves it. Add new statuses there, not ad hoc.
- **Server/client boundary:** server pages render `PageHeader` + stats, then a client feature component for interactivity. Never pass functions or Lucide icon components from a server component into a client one — that's why nav/command config is imported *inside* `app-chrome.tsx` (a client component), not passed down as props.
- **`@pbss/ui` is consumed as source** (no build step) via Next `transpilePackages`. Components import `cn` from `../lib/utils`; the package barrel is `src/index.ts`.
- Next 15: `params` and `searchParams` are **Promises** in server components — `await` them.

## Mock data conventions

Believable, never placeholder ("John Doe"/"ABC Company" are banned). Real-looking SL + intl entities (e.g. *Ceylon Logistics & Supplies (Pvt) Ltd* `V10294`, *Access Engineering PLC* `AEL.N0000`), **LKR**, dates around **2026**. Money is `{ amount, currency: "LKR" }`; totals are computed from lines (15% VAT) so they stay internally consistent. Detail pages look up by stable slug `id` (distinct from the human-facing `number`).

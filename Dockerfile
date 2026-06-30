# syntax=docker/dockerfile:1
# Multi-stage build for one app of the PBSS monorepo.
# Pass which app to build with --build-arg APP=supplier|customer.
# Debian (glibc) base so Next's x64-gnu swc binary runs.

ARG APP=supplier

# ---------- base: pnpm via corepack ----------
FROM node:20-slim AS base
ENV PNPM_HOME=/pnpm
ENV PATH=$PNPM_HOME:$PATH
RUN corepack enable
WORKDIR /repo

# ---------- builder: install + build the target app ----------
FROM base AS builder
ARG APP
COPY . .
RUN pnpm install --frozen-lockfile
RUN pnpm --filter "$APP" build

# ---------- runner: minimal standalone server ----------
FROM node:20-slim AS runner
ARG APP
ENV NODE_ENV=production
ENV HOSTNAME=0.0.0.0
WORKDIR /repo

# non-root user
RUN groupadd --system --gid 1001 nodejs \
  && useradd --system --uid 1001 --gid nodejs nextjs

# self-contained server + traced node_modules (rooted at the monorepo)
COPY --from=builder --chown=nextjs:nodejs /repo/apps/${APP}/.next/standalone ./
# static assets and (if any) public dir are not included in standalone
COPY --from=builder --chown=nextjs:nodejs /repo/apps/${APP}/.next/static ./apps/${APP}/.next/static

USER nextjs

# bake the server entrypoint path (ARG is not available at runtime)
ENV APP_SERVER=apps/${APP}/server.js
# PORT is provided by docker-compose per service
CMD ["sh", "-c", "node $APP_SERVER"]

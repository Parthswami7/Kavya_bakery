# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Primary artifact is the Kavya Bakery website.

## Artifacts

### Kavya Bakery (`artifacts/kavya-bakery`)
- **Type**: React + Vite frontend-only website
- **Preview path**: `/`
- **Pages**: Home (`/`), Menu (`/menu`), Contact (`/contact`)
- **Features**: Full menu with retail/wholesale pricing, order inquiry form, responsive navbar, footer with all registration details (UDYAM, FSSAI, GSTIN)
- **Design**: Warm cream/amber color scheme, mobile-responsive

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **Frontend**: React + Vite + Tailwind CSS v4 + Wouter routing
- **API framework**: Express 5 (api-server artifact)
- **Database**: PostgreSQL + Drizzle ORM (available but not used by Kavya Bakery)
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/kavya-bakery run dev` — run Kavya Bakery frontend
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.

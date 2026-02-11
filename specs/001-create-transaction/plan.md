# Implementation Plan: Simple Personal Finance Tracker Demo

**Branch**: `001-create-transaction` | **Date**: 2026-02-09 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/001-create-transaction/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/commands/plan.md` for the execution workflow.

## Summary

Build a simple personal finance tracker demo for a single user. The user can add income and expense transactions with categories, view a basic monthly dashboard with totals, filter and search transactions, and export the current list to CSV. The approach uses Next.js (App Router), TypeScript, Supabase (PostgreSQL), and a clear separation of UI, API, and service layers as per project constitution.

## Technical Context

**Language/Version**: TypeScript (4.x+), Next.js (14+)
**Primary Dependencies**: Next.js, React, Supabase JS, CSV export library (e.g., papaparse)
**Storage**: Supabase (PostgreSQL)
**Testing**: Jest, React Testing Library (unit/integration); manual E2E for demo
**Target Platform**: Web (modern browsers)
**Project Type**: Web (monorepo, single-app)
**Performance Goals**: Instant dashboard update after transaction; page load <1s for demo data
**Constraints**: Stateless UI, no business logic in components, all data via service layer, no soft delete
**Scale/Scope**: Single user, demo scale (hundreds of transactions max)

## Constitution Check

All gates pass:

- All business rules in `/specs/*.md`
- No business logic in UI, only in service layer
- API handlers are thin, no DB logic in routes
- TypeScript everywhere, no `any`, types in `src/types`
- Supabase is sole DB, schema follows specs
- Naming conventions, error handling, and security as per constitution

## Project Structure

### Documentation (this feature)

```text
specs/[###-feature]/
├── plan.md              # This file (/speckit.plan command output)
├── research.md          # Phase 0 output (/speckit.plan command)
├── data-model.md        # Phase 1 output (/speckit.plan command)
├── quickstart.md        # Phase 1 output (/speckit.plan command)
├── contracts/           # Phase 1 output (/speckit.plan command)
└── tasks.md             # Phase 2 output (/speckit.tasks command - NOT created by /speckit.plan)
```

ios/ or android/

### Source Code (repository root)

```text
src/
├── app/
│   ├── api/
│   │   └── transactions/ (API route handlers)
│   ├── dashboard/ (dashboard page)
│   ├── transactions/ (transaction list, add form)
│   └── categories/ (category management)
├── components/ (TransactionForm, TransactionTable, DateFilter, ExportCSVButton)
├── services/ (transactions.ts, categories.ts)
├── types/ (transaction.ts, category.ts)
└── lib/ (csv.ts, supabase.ts, utils)
```

**Structure Decision**: Use Next.js App Router structure, all business logic in `src/services`, types in `src/types`, UI in `src/components`, API in `src/app/api`. No backend folder split; all in one monorepo as per constitution.

## Complexity Tracking

No constitution violations. No unnecessary complexity introduced.

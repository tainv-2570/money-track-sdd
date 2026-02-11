# Constitution – Money Track SDD Project

## 1. Source of Truth

- All business rules MUST originate from `/specs/*.md`
- Generated code MUST NOT introduce new business logic
- Manual code changes MUST reflect back into specs

---

## 2. Architecture Principles

### 2.1 General

- Monorepo using Next.js App Router
- Frontend and Backend live in the same codebase
- Clear separation between UI, API, and Domain logic

### 2.2 Frontend (FE)

- FE resides under `src/app` and `src/components`
- UI components MUST be stateless when possible
- Business logic is NOT allowed in UI components
- Data fetching MUST go through service layer

### 2.3 Backend (BE)

- Backend is implemented using Next.js Route Handlers
- API routes live under `src/app/api`
- API handlers MUST be thin
- No database logic directly in route handlers

### 2.4 Service Layer

- All business logic lives in `src/services`
- Services communicate with Supabase
- Services enforce domain rules defined in `domain.md`

---

## 3. Data & Database Rules

- Supabase (PostgreSQL) is the ONLY database
- Database schema MUST follow `specs/database.md`
- No implicit columns or tables allowed
- UUID is the primary key for all entities
- Soft delete is NOT allowed unless specified

---

## 4. Type System

- TypeScript MUST be used everywhere
- Types MUST be generated from specs where possible
- No usage of `any`
- Shared types live under `src/types`

---

## 5. Naming Conventions

- Table names: snake_case, plural
- Columns: snake_case
- TypeScript types: PascalCase
- Files: kebab-case or camelCase (consistent per folder)

---

## 6. Error Handling

- API errors MUST return structured JSON
- No raw database errors exposed to client
- Validation errors MUST be explicit

---

## 7. Time & Money

- All timestamps MUST be stored as UTC
- Monetary values MUST be stored as numeric (not float)
- Currency formatting is handled at UI layer only

---

## 8. Export & Reporting

- CSV export MUST reflect filtered data
- Reporting queries MUST be reproducible from specs
- No hard-coded report logic

---

## 9. Security

- Authentica

**Version**: 1.0.0 | **Ratified**: 2026-02-09 | **Last Amended**: 2026-02-09

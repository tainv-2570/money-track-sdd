# Tasks: Simple Personal Finance Tracker Demo

**Input**: Design documents from `/specs/001-create-transaction/`
**Prerequisites**: plan.md (required), spec.md (required for user stories)

---

## Phase 1: Setup (Shared Infrastructure)

- [ ] T001 Create project structure per implementation plan
- [ ] T002 Initialize Next.js + TypeScript project with dependencies (Supabase JS, papaparse)
- [ ] T003 [P] Configure ESLint, Prettier, and basic formatting

---

## Phase 2: Foundational (Blocking Prerequisites)

- [ ] T004 Setup Supabase project and database schema for Transaction and Category
- [ ] T005 [P] Create base types in src/types/transaction.ts and src/types/category.ts
- [ ] T006 [P] Implement Supabase client in src/lib/supabase.ts
- [ ] T007 Setup environment config for Supabase keys
- [ ] T008 [P] Create base service files: src/services/transactions.ts, src/services/categories.ts
- [ ] T009 Setup error handling and logging utilities in src/lib/

---

## Phase 3: User Story 1 - Add a Transaction (Priority: P1) 🎯 MVP

**Goal**: User can add a new income or expense transaction with amount, category, date, and optional note.
**Independent Test**: Add a transaction and verify it appears in the list and updates the dashboard totals.

- [ ] T010 [P] [US1] Create TransactionForm component in src/components/TransactionForm.tsx
- [ ] T011 [P] [US1] Implement transaction creation API in src/app/api/transactions/route.ts
- [ ] T012 [US1] Implement addTransaction service in src/services/transactions.ts
- [ ] T013 [US1] Add validation for amount/date/category in TransactionForm
- [ ] T014 [US1] Update transaction list after add (src/app/transactions/page.tsx)
- [ ] T015 [US1] Update dashboard totals after add (src/app/dashboard/page.tsx)

---

## Phase 4: User Story 2 - View Monthly Dashboard (Priority: P2)

**Goal**: User can view a dashboard showing total income, expenses, and balance for the month.
**Independent Test**: Add transactions and verify dashboard updates with correct totals.

- [ ] T016 [P] [US2] Create dashboard page in src/app/dashboard/page.tsx
- [ ] T017 [P] [US2] Implement dashboard summary logic in src/services/transactions.ts
- [ ] T018 [US2] Display monthly totals and balance in dashboard UI

---

## Phase 5: User Story 3 - Filter and Search Transactions (Priority: P3)

**Goal**: User can filter transactions by category/type and search by note/amount.
**Independent Test**: Add several transactions, use filters/search, and verify the list updates accordingly.

- [ ] T019 [P] [US3] Create DateFilter and filter UI in src/components/DateFilter.tsx
- [ ] T020 [P] [US3] Implement filter/search logic in src/services/transactions.ts
- [ ] T021 [US3] Update transaction list UI to support filtering/searching (src/app/transactions/page.tsx)

---

## Phase 6: User Story 4 - Export Transactions to CSV (Priority: P4)

**Goal**: User can export the currently filtered transaction list to CSV.
**Independent Test**: Filter transactions, export to CSV, and verify the file matches the current list.

- [ ] T022 [P] [US4] Create ExportCSVButton component in src/components/ExportCSVButton.tsx
- [ ] T023 [P] [US4] Implement CSV export logic in src/lib/csv.ts
- [ ] T024 [US4] Integrate export button with transaction list UI

---

## Final Phase: Polish & Cross-Cutting

- [ ] T025 Add loading/error states to all forms and lists
- [ ] T026 Add basic responsive styles to all pages/components
- [ ] T027 Review and update documentation (README, quickstart.md)

---

## Dependencies

- Phase 2 must complete before any user story phases
- User stories can be developed and tested independently after foundational phase
- Dashboard and transaction list update depend on transaction creation
- Export depends on filter/search and transaction list

## Parallel Execution Examples

- T003, T005, T006, T008 can be done in parallel
- User story phases can be developed in parallel after foundation
- UI components (TransactionForm, DateFilter, ExportCSVButton) can be built in parallel

## MVP Scope

- Phase 3 (User Story 1) is the MVP: add transaction, see it in the list, dashboard updates

## Format Validation

- All tasks follow checklist format: `- [ ] Txxx [P?] [US?] Description with file path`
- Each user story phase is independently testable
- File paths are explicit for every task

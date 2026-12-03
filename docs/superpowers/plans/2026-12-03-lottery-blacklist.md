# Lottery Blacklist Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans or superpowers:subagent-driven-development to implement this plan task-by-task. Steps use checkbox (`- [x]`) syntax for tracking.

**Goal:** Let admins exclude ticket numbers from the lottery while preserving transport access.

**Architecture:** Store `blacklistedTickets: string[]` in the existing lottery state. A shared backend ticket-normalization helper supports public lookup and transactional draw filtering. Admin settings use the existing callable revision and authorization checks.

**Tech Stack:** Angular 19, TypeScript, Firebase callable Functions, Realtime Database, Node test runner.

**Spec:** `docs/superpowers/specs/2026-12-03-lottery-blacklist-design.md`

## Global Constraints

- Transport and event notices remain visible; hide only the lottery ticket panel/modal.
- Match stored ticket numbers case-insensitively after trimming; preserve leading zeros.
- Only active admins can read/edit the blacklist. Drawers/operators get filtered pools and counts.
- Clearing results preserves the blacklist; existing winners/history remain until explicit redraw/reset.
- No production deployment, actual draw or live data changes.

## Review Focus

- Looking up an employee ID must still apply the stored ticket's blacklist membership (Task 2).
- A role revoked between read and commit must prevent saves (Task 1).
- A stale admin save must not overwrite another screen's edits (Task 1).
- Removing a blacklisted previous winner must not bypass history exclusions (Task 1).
- A later blocked lookup must close an already-open ticket modal (Task 2).

### Task 1: Persist and enforce the blacklist

**Files:** create `functions/lottery-eligibility.js`; modify `functions/lottery.js`, `functions/lottery.test.js`.

**Interfaces:** shared `ticketKey(ticket: string): string` and `isBlacklisted(ticket: string, tickets: string[]): boolean`; new callable command `{action:'blacklist',blacklistedTickets:string[],expectedRevision:number,requestId:string}`; admin response adds `blacklistedTickets`, all lottery responses add `blacklistedCount`.

- [x] Add failing handler tests for normalized/deduplicated lists, leading zeros, exclusion from draw/redraw/preview, role denial and revocation, stale revisions, active-reveal locking, reset persistence, removing entries and previous-winner protection. Validate at most 10,000 entries, each a nonblank string of at most 64 characters before deduplication; reject malformed requests atomically.
- [x] Run `node --test functions/lottery.test.js` and confirm new behavior fails.
- [x] Implement shared matching and the admin-only command with transaction-time checks. Preserve the list in `stateOf`; count blacklist exclusions separately from missing/duplicate tickets. Return the list only to admins. Retain current winner/history behavior.
- [x] Re-run backend tests and confirm success.

### Task 2: Preserve transport while hiding excluded tickets

**Files:** modify `functions/index.js`, `functions/lookup-transport.test.js`, `src/app/services/models.ts`, `src/app/pages/public.page.ts`, `scripts/public-search.test.cjs`.

**Interfaces:** public lookup adds `lotteryEligible: boolean`; derives membership from the matched attendee's stored ticket and the saved blacklist, never from search input. Public responses do not contain the list.

- [x] Add failing tests for blocked lookup through employee ID, retained transport, allowed and empty-ticket results, hidden-panel eligibility and closing an earlier modal on a subsequent search.
- [x] Run `node --test functions/lookup-transport.test.js scripts/public-search.test.cjs`.
- [x] Read the blacklist after matching the attendee; return eligibility with existing transport. Add a `canViewLotteryTicket` getter and use it for the ticket panel and modal content, with an open handler that also checks eligibility. Preserve the existing close-on-search behavior and transport cards.
- [x] Re-run lookup/page tests and Angular template compilation.

### Task 3: Admin editor, documentation and verification

**Files:** modify `src/app/services/lottery.service.ts`, `src/app/pages/lottery/lottery.page.ts`, `src/app/pages/lottery/lottery.page.html`, `src/app/pages/lottery/lottery.page.css`, `scripts/lottery-page.test.cjs`, `docs/ADMIN_LOTTERY.md`, `docs/RELEASE.md`.

**Interfaces:** add `openBlacklist()`, `saveBlacklist()`, `closeBlacklist()`, a draft textarea and captured revision. Separate dialog/save command from prize editing; share existing busy, error and polling protections.

- [x] Add failing page tests for admin-only opening, parsing commas/newlines, preserving zeros, saving the captured revision, preventing duplicate submissions, stale-save recovery and retained draft on ordinary failure.
- [x] Run `node --test scripts/lottery-page.test.cjs`.
- [x] Add admin-only Blacklisted tickets toolbar button and accessible dialog with Save/Cancel and guidance about transport, existing winners and reset persistence. Show blacklist exclusion counts separately; update reset copy to clarify blacklist retention.
- [x] Run focused tests, `npm test`, `./node_modules/.bin/ngc -p tsconfig.app.json --noEmit`, `npm run build`, and `git diff --check`. Report the known unrelated import wording failure separately if still present. Inspect the finished diff against the approved design.
- [x] Update usage and release docs with scoped `functions:lottery,functions:lookupTransport` and Hosting deployment instructions; do not deploy. Record actual verification outcomes and any browser/live-test limits.

## Execution record — 3 December 2026

Implemented all three tasks directly in the current checkout. Initial focused run failed eight new/updated cases, then passed after implementation and correcting a test helper that accidentally reused an idempotency request ID. Final focused run: 52/52 pass. Full suite: 102/103 pass; the sole existing failure is `rejects missing IDs, invalid statuses, duplicate normalized IDs and ticket numbers` in `functions/import-data.test.js`, which expects obsolete Employee ID wording.

Angular compilation passed. The sandbox build aborted; the approved build outside the sandbox passed with existing dashboard optional-chain warnings. `git diff --check` passed. Fresh independent code review found no important correctness/security defects; its documentation observation was resolved by updating ADMIN_LOTTERY.md and RELEASE.md. No browser/Firebase-emulator/live validation, deployment, draw or live blacklist mutation was performed.

Implementation detail: eligibility requires an explicit true flag, so old backend responses hide the ticket panel until the callable is deployed. Deploy both callables before Hosting as documented.

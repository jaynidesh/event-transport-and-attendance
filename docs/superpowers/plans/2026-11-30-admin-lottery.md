# Admin Lottery Implementation Plan

> **For agentic workers:** Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Deliver eight shared, admin-only prize draws with auditable replacements.
**Architecture:** One callable reads state and runs revision-checked event-root transactions. Angular polls shared state and displays an accessible draw animation and prize board.
**Tech Stack:** Angular 19, Firebase Realtime Database, callable Functions, node:test.
**Spec:** docs/superpowers/specs/2026-11-30-admin-lottery-design.md

## Global Constraints
- All attendee records with unique nonblank tickets are eligible, regardless of registration or attendance status.
- Eight prize slots; winners and replaced winners are excluded permanently in this event draw.
- Redraw retains history and does not alter attendance.
- Admin checks and eligibility occur at commit; no client writes or rule relaxation.

## Review Focus
- Concurrent clicks and retries must not advance two slots or overwrite a winner.
- Ticket changes and admin revocation between request and transaction must be respected.
- Duplicate, missing and zero-prefixed tickets must be treated correctly.
- Failed network responses must refresh state without automatically retrying a draw.
- Timers, animation and fullscreen must work safely on mobile and navigation away.

### Task 1: Backend
Files: functions/lottery.js, functions/lottery.test.js, functions/index.js.
Interface: createLotteryHandler(db,HttpsError,allowedEvents) produces a callable handler. Requests carry action, eventId, expectedRevision, requestId, slot or prizes. Responses carry revision, prizes, winners, history, eligibleCount, remainingCount, excludedCount and previewTickets.
- [x] Write tests for eligibility, eight distinct winners, redraws, exhaustion, auth/revocation, stale revision/retry and prize validation.
- [x] Run tests to see missing implementation fail.
- [x] Implement crypto.randomInt selection and event-root transaction, export lottery callable.
- [x] Run backend tests to verify the complete contract.

### Task 2: Admin UI
Files: src/app/pages/lottery/*, src/app/services/lottery.service.ts, src/main.ts, admin.guard.ts, login.page.ts and dashboard.page.html.
- [x] Implement typed callable service and polling page, draw/replacement confirmation, pending prize settings, history and fullscreen.
- [x] Add admin-only navigation and login return path.
- [x] Run Angular compiler and production build; exercise page where local tooling permits.

### Task 3: Verification and handoff
- [x] Run full test suite and report any pre-existing failures separately.
- [x] Review backend concurrency and page edge cases with a fresh reviewer; fix material findings.
- [x] Document operation and scoped deployment commands; record verified versus unverified behavior.

## Progress and rulings
- Native implementation in current checkout: sandbox denied git worktree creation; preserve existing changes. No commits or deployment requested.
- Shared refresh uses eight-second callable polling to avoid expanding database read rules.

- Backend: 11 tests passed, including optimistic transaction conflict/retry simulation. Page logic: 6 tests passed.
- Production build passed outside the sandbox. Existing CSV-validation test still fails; unrelated source was preserved.
- Fresh reviewer found no blocking issues. Noted retry-payload fingerprinting for prize settings as a minor hardening opportunity; clients generate a new UUID for every settings submission. Concurrency-test coverage added after review.
- Browser access host unavailable; local fictional-data preview could not be visually exercised. Live Firebase and device validation remain deployment checks.
- Operator/deployment guide: docs/ADMIN_LOTTERY.md. No deployment or commits performed.

## Follow-up: lottery-only role
- [x] Add failing backend permission tests for lottery_operator: state, draw, redraw, prizes, clear, inactive/revoked denial; prove imports remain denied.
- [x] Add policy/guard tests for lottery-only landing, import restrictions and blocked attendee database access, preserving existing staff roles.
- [x] Implement role helper, guarded lottery home, login destinations, lottery callable role check and narrowed attendance rules.
- [x] Add grant-lottery command, deployment/role instructions, run tests/build and independent access-control review.

- Role follow-up complete: lottery_operator gets draw/redraw actions and separate home; settings and reset are admin-only. Attendee rules now allow only existing attendance roles; imports remain admin-only. No account grants or deployment performed.
- Fresh access review found no authorization bypass; global attendance/navigation links were removed from lottery-home after its UI observation. Emulator/browser/live account checks remain unverified.

# Remote Lottery Implementation Plan

> **For agentic workers:** Use superpowers:executing-plans for inline implementation and independent final review.

**Goal:** Let a lottery_drawer login trigger the existing big screen remotely.
**Architecture:** Atomic callable saves winner plus a shared 10-second presentation deadline. Both clients poll every second; the stage defers visible winner/history until the deadline. Current attendance rules already deny unlisted roles.
**Tech Stack:** Angular, Firebase callable + Realtime Database, node:test.
**Spec:** docs/superpowers/specs/2026-12-01-remote-lottery-design.md

## Global Constraints
- Drawer: next prize and confirmed redraws; no settings/reset/attendance/import.
- Operator retains local draw/redraw and receives remote animation; admin retains settings/reset.
- Shared reveal deadline is 10 seconds. Mutations blocked during reveal, idempotent same-request retry allowed.
- Existing saved draws without presentation metadata remain readable.

## Review Focus
- Same-revision simultaneous triggers and a fresh-revision trigger during reveal.
- Reconnect during reveal, completed history, local/remote double animation.
- Pending winner visibility in board/history and reduced motion.
- Role downgrade at commit; drawer denial of all other commands/routes.
- Timer teardown and errors after an ambiguously committed command.

## Tasks
- [x] Backend: tests first for role matrix, reveal metadata, timed lock, retry and legacy reads; implement callable clock injection for deterministic tests.
- [x] Role and controller: tests for route policies, add controller page, grant command and guard wiring.
- [x] Stage: tests for remote presentation, masking, repeat suppression and teardown; share local/remote presentation path.
- [x] Verify: full suite/build, fresh review, operation/deployment documentation. Report browser/live verification separately.

## Results

Implemented inline in the current checkout; existing user changes and 10-second animation retained. The controller and stage use one-second polling rather than expanding database access. Fresh reviewer found one accessibility announcement issue; a regression test reproduced it and the fix passed. Added controlled scheduler tests for the normal-motion branch, remaining-time callback and active-animation teardown. No live operations or deployment performed. Full build passes; the pre-existing Employee ID CSV validation assertion remains failing. Browser/device and real Firebase integration are not verified.

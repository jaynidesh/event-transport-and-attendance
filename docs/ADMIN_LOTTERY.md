# Admin lottery draw

Open **Staff dashboard → Launch lottery draw** (admin accounts only), or `/staff/lottery`. The page uses the burgundy-and-gold layout from the supplied `lucky-ticket.html`, with five prize slots, animated ticket digits, prize settings, fullscreen and draw history.

## Running the five prizes

1. Check attendee attendance and ticket assignments in the dashboard.
2. Open **Prizes** to set five distinct names (up to 48 characters each). Defaults run from Fifth prize to Grand prize. Completed prizes cannot be renamed.
3. Click **Draw winner**, then **Draw next** for each remaining prize. The server saves each selection before the winning number is revealed.
4. If a winner does not come forward, use **Redraw** on that prize and confirm the displayed ticket. The replacement occupies the same slot. The old winner remains excluded and appears in history as **did not come forward**; their attendance record is unchanged.
5. Clicking a winning number displays that prize on the main stage. Redraw remains available after all five prizes are drawn, provided another eligible ticket remains.

Only records with `registrationStatus: attending` and `attendance.status: present` enter. A ticket must be a nonblank string and unique across the event after trimming and case normalization; missing/ambiguous tickets are excluded and counted. Leading zeros are preserved. Previously selected people AND ticket numbers remain excluded, including replaced winners and later ticket reassignments. The stage never invents numbers outside the eligible pool for its animation.

Results refresh across open administrator pages every five seconds while the page is visible and no dialog/command is active. A second admin acting on stale results receives a conflict and refreshed results. After an interrupted request, review the refreshed prize board: a winner may already have been saved. The page does not automatically retry a draw.

## Clearing results after testing

Open **Prizes → Clear test results → Clear draw results**. Confirm the warning to permanently clear the five winners, redraw history and ticket exclusions for all administrators. Cancel makes no changes. Saved prize names and all attendance records are preserved; eligible previous winners can enter a new draw again.

The server requires an active admin, explicit confirmation and the revision captured when settings were opened. If another admin changes the draw, clearing fails and refreshes the latest results for review. The revision increases rather than restarting, so old draw/reset requests cannot overwrite the new round. Other screens pick up the cleared results on their next refresh. Unsaved prize-name edits are not saved by clearing results.

## Implementation and access

- `functions/lottery.js`: callable handler, `crypto.randomInt` selection, command validation, server-side active-admin authorization, revision checks, idempotent draw retries and event-root transaction.
- `functions/index.js`: exports the `lottery` callable in `us-central1`.
- `src/app/services/lottery.service.ts`: typed callable requests/responses.
- `src/app/pages/lottery/`: Angular page, stage styling and actions.
- `src/main.ts`, `admin.guard.ts`, `login.page.ts`, `dashboard.page.html`: guarded route, login return path and admin-only navigation.

The transaction stores `events/eoy2026/lottery` with revision, prize names, current winners, history (including admin UID and timestamps) and last request metadata. It rechecks authority and current attendance at commit, preserves unrelated event fields, and uses one atomic write to prevent conflicting winners. Reads also require an active admin. Browser code never writes the lottery node directly; no Realtime Database rule changes are needed.

The event-root transaction deliberately covers both attendance and draw state for consistent eligibility. Attendance/import writes can cause retries; if contention prevents a commit, the page shows an error instead of choosing a local winner.

## Deployment

Implementation does not deploy itself. From this repository, deploy only the new callable first, then build and deploy Hosting:

```sh
firebase deploy --only functions:lottery --project sbmeoy-76e19
npm run build
firebase deploy --only hosting --project sbmeoy-76e19
```

Do **not** deploy database rules for this feature. These commands do not reset existing draw results. Hosting-only deployment is insufficient because the new page requires the callable.

Before the event, verify with an authorized admin in a separate test event/project: five draws, a replacement, refresh persistence, a second admin conflict, and non-admin denial. Use a separate test event/project where possible. If testing against the event data, an administrator must explicitly clear test results before the real draw; clearing permanently removes the current draw history.

## Validation recorded on 30 November 2026

- Backend tests cover present-only eligibility, ambiguous/missing tickets, leading zeros, five distinct winners, redraw history, exhausted pools, admin denial/revocation, stale commands, idempotent draw/reset retry, confirmed clearing, preserved attendance/prizes, ticket reassignments, and optimistic concurrent transaction retries including an initial null-cache callback.
- Page method tests cover rapid clicks, lost responses, offline refresh, stale poll responses, navigation cleanup and cancelled redraw confirmation. Angular/browser APIs are substituted in those tests; they are not browser integration tests.
- Angular production build and compile passed. The sandboxed build exited 134; the approved build outside the sandbox passed. Existing dashboard optional-chain warnings remain.
- Full suite has a pre-existing failure in `functions/import-data.test.js`, test **rejects missing IDs, invalid statuses, duplicate normalized IDs and ticket numbers**, which expects an error containing `Employee ID`. That failure was reproduced before implementing the draw.
- Browser verification was attempted with a local fictional-data preview, but the browser access host was unavailable. Visual layout, mobile/fullscreen behavior, real Firebase integration and live authorization remain unverified. No production deployment, real draw, or clearing of live results was performed.

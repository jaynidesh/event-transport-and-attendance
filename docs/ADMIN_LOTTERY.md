# Lottery draw access

Admins open **Staff dashboard → Launch lottery draw**. Lottery operators sign in to a separate landing page with **Lucky Draw** and **Sign out**. Both roles can access `/staff/lottery`. The page uses the burgundy-and-gold layout from the supplied `lucky-ticket.html`, with eight prize slots, animated ticket digits, prize settings, fullscreen and draw history.

Existing five-prize draws keep their saved names, winners and history, with three new slots appended. New draws default from Eighth prize through Grand prize. Pending names can be changed in Prizes.

## Triggering the big screen from another login

1. Sign in as `lottery_operator` on the big-screen device, open **Lucky Draw**, and select **Full screen**. Keep the page visible and connected.
2. On a separate device/browser profile, sign in as `lottery_drawer`. It opens `/staff/lottery-control` with the next prize and a **Draw winner** button.
3. Click **Draw winner** on the controller. Firebase saves the winner and a shared presentation deadline. Within the next one-second poll, the big screen starts/resumes the animation, then reveals that same winner. The pending winner stays out of the visible prize board and history until reveal.
4. The controller disables its button during the reveal. Afterward it can trigger the next prize. The controller lists completed prizes with Redraw buttons. A confirmed redraw replaces that prize and excludes the old winner, with the same big-screen animation. Drawers cannot change prize names or clear results.

A screen reconnecting during the 10-second window resumes the remaining animation; a completed draw displays directly without replay. Reduced-motion viewers wait for the same reveal without spinning digits. Network and polling delay can affect exact visual synchronization. The controller does not check whether a display is online: keep the big-screen page open before triggering. No extra Firebase database read permission is granted.

Grant the new role to an **existing Firebase Auth account** using Admin credentials and `FIREBASE_DATABASE_URL`:

```sh
npm run grant-lottery-drawer -- YOUR_AUTH_UID eoy2026
```

This sets `role: "lottery_drawer", active: true`, preserving other staff fields. Drawer accounts cannot access attendance or imports. Existing `lottery_operator` and admin permissions are unchanged. For this remote feature, deploy `functions:lottery` and Hosting together; the current attendance allowlist already excludes the new role. If the lottery-role database rules have not been deployed, deploy those restrictions before granting either lottery-only role. Rebuild Android APKs when using the new flow inside the installed app.

## Running the eight prizes

1. Check attendee ticket assignments in the dashboard.
2. Open **Staff dashboard → Settings → Prizes** to set eight distinct names (up to 48 characters each). Defaults run from Eighth prize to Grand prize. Completed prizes cannot be renamed.
3. Click **Draw winner**, then **Draw next** for each remaining prize. The server saves each selection before the winning number is revealed.
4. If a winner does not come forward, use **Redraw** on that prize and confirm the displayed ticket. The replacement occupies the same slot. The old winner remains excluded and appears in history as **did not come forward**; their attendance record is unchanged.
5. Clicking a winning number displays that prize on the main stage. Redraw remains available after all eight prizes are drawn, provided another eligible ticket remains.

All attendee records enter regardless of registration or attendance status, including Pending, Absent, Not attending, and records without those status fields. A ticket must be a nonblank string and unique across the event after trimming and case normalization; missing/ambiguous tickets are excluded and counted. Leading zeros are preserved. Previously selected people AND ticket numbers remain excluded, including replaced winners and later ticket reassignments. The stage never invents numbers outside the eligible pool for its animation.

Results refresh across open lottery pages every second while the page is visible and no dialog/command is active. Each draw has a shared 10-second reveal deadline; another draw, settings save or reset cannot commit until that reveal finishes. Another lottery user acting on stale results receives a conflict and refreshed results. After an interrupted request, review the refreshed prize board: a winner may already have been saved. The page does not automatically retry a draw.

## Clearing results after testing

Open **Staff dashboard → Settings → Prizes → Clear test results → Clear draw results**. Confirm the warning to permanently clear the eight winners, redraw history and ticket exclusions for all lottery users. Cancel makes no changes. Saved prize names and all attendance records are preserved; eligible previous winners can enter a new draw again.

The server requires an active admin, explicit confirmation and the revision captured when settings were opened. If another lottery user changes the draw, clearing fails and refreshes the latest results for review. The revision increases rather than restarting, so old draw/reset requests cannot overwrite the new round. Other screens pick up the cleared results on their next refresh. Unsaved prize-name edits are not saved by clearing results.

## Implementation and access

- `functions/lottery.js`: callable handler, `crypto.randomInt` selection, command validation, server-side administrator/lottery-operator authorization, revision checks, idempotent draw retries and event-root transaction.
- `functions/index.js`: exports the `lottery` callable in `us-central1`.
- `src/app/services/lottery.service.ts`: typed callable requests/responses.
- `src/app/pages/lottery/`: Angular page, stage styling and actions.
- `src/main.ts`, `admin.guard.ts`, `login.page.ts`, `dashboard.page.html`: guarded routes, role-specific login destinations and navigation.

The transaction stores `events/eoy2026/lottery` with revision, prize names, current winners, history (including acting user UID and timestamps) and last request metadata. It rechecks authority and current ticket eligibility at commit, preserves unrelated event fields, and uses one atomic write to prevent conflicting winners. Reads also require an active admin or lottery operator. Browser code never writes the lottery node directly. The lottery-only role is explicitly excluded from attendee read/write permissions in database rules.

The event-root transaction deliberately covers both attendee ticket records and draw state for consistent eligibility. Attendance/import writes can cause retries; if contention prevents a commit, the page shows an error instead of choosing a local winner.

## Deployment

Implementation does not deploy itself. This role requires **database rules, the lottery Function, and Hosting**. Deploy and verify the restrictions before granting the new role to an account.

First compare the deployed rules with `database.rules.json` and preserve unrelated live settings (including indexes). A database deployment replaces the entire rules document. Once reconciled, deploy in this order:

```sh
firebase deploy --only database --project sbmeoy-76e19
firebase deploy --only functions:lottery --project sbmeoy-76e19
npm run build
firebase deploy --only hosting --project sbmeoy-76e19
```

These commands do not reset draw results. Hosting-only deployment cannot enforce the new role: the old callable rejects it, and old database rules permit attendance access to every active staff record.

### Grant lottery-only access

The Firebase Authentication account must already exist. Use the same Admin credentials and `FIREBASE_DATABASE_URL` as the other role scripts:

```sh
npm run grant-lottery -- YOUR_AUTH_UID eoy2026
```

This updates `events/eoy2026/staff/YOUR_AUTH_UID` to `role: "lottery_operator", active: true`, preserving unrelated fields. Sign in again after changing a role. No account has been granted by this implementation.

Lottery operators may view results and draw/redraw. Prize settings and clearing results are admin-only, hidden from operators and rejected by the callable even if requested directly. They cannot read the attendance list, update attendance, export attendees, or import employees. Attendance access remains available to active `admin`, `staff`, `moderator`, and `checkin` roles. Imports remain admin-only. Public transport lookup remains public.

Before the event, verify with an authorized admin in a separate test event/project: eight draws, a replacement, refresh persistence, a second admin conflict, lottery-operator access, and denial for other roles. Use a separate test event/project where possible. If testing against the event data, an administrator must explicitly clear test results before the real draw; clearing permanently removes the current draw history.

## Validation recorded on 30 November 2026

- Backend tests cover eligibility across all registration and attendance statuses, ambiguous/missing tickets, leading zeros, eight distinct winners, redraw history, exhausted pools, admin denial/revocation, stale commands, idempotent draw/reset retry, confirmed clearing, preserved attendance/prizes, ticket reassignments, and optimistic concurrent transaction retries including an initial null-cache callback.
- Page method tests cover rapid clicks, lost responses, offline refresh, stale poll responses, navigation cleanup and cancelled redraw confirmation. Angular/browser APIs are substituted in those tests; they are not browser integration tests.
- Angular production build and compile passed. The sandboxed build exited 134; the approved build outside the sandbox passed. Existing dashboard optional-chain warnings remain.
- Full suite has a pre-existing failure in `functions/import-data.test.js`, test **rejects missing IDs, invalid statuses, duplicate normalized IDs and ticket numbers**, which expects an error containing `Employee ID`. That failure was reproduced before implementing the draw.
- Browser verification was attempted with a local fictional-data preview, but the browser access host was unavailable. Visual layout, mobile/fullscreen behavior, real Firebase integration and live authorization remain unverified. No production deployment, real draw, or clearing of live results was performed.

- Lottery role verification: backend tests exercise operator draw/redraw, denied settings/reset, and revoked/inactive denial; guard tests cover redirects and other-role rejection; import tests reject the operator. Database policy tests evaluate the checked-in rule expressions with snapshot substitutes, not the Firebase emulator. Production rule deployment and live account testing remain unverified.

## Remote-draw validation (1 December 2026)

Backend and page tests cover drawer authorization, shared 10-second presentation metadata, mutation locking, idempotent retries, remote/initial-load animation, hiding pending results, no replay of completed draws, controller duplicate clicks, lost responses, server-relative time, normal/reduced-motion paths and timer cleanup. The normal-motion tests invoke a controlled scheduler; these are not physical screen/browser tests. Independent review found and prompted a fix for the winner's accessible announcement. Production build passed. The existing CSV-import-validation test remains the sole suite failure. No deployment, account grant, actual draw, Firebase-emulator integration or two-device browser validation was performed.

## Blacklisted tickets

Admins open **Staff dashboard → Settings → Blacklisted tickets**, enter lottery ticket numbers separated by commas or new lines, and select **Save blacklist**. Use the stored lottery ticket number, including leading zeros, rather than the employee ID. Matching ignores case and surrounding whitespace; duplicate entries are combined. Numbers may be listed before their attendees are imported. Emptying and saving the list removes all manual exclusions.

Blacklisted attendees keep their pickup/drop-off details and event notice. Their lottery ticket panel/modal is hidden on subsequent lookups. Existing open tickets are not remotely recalled. The server excludes the listed tickets from draws, redraws and animation previews. Operators and drawers cannot view or edit the list. The lottery stage does not display the blacklist exclusion count.

Removing a ticket restores eligibility only if its ticket is valid, unique and has not already won. Blacklisting a previous winner does not rewrite results or history; use confirmed Redraw if a replacement is needed. **Clear draw results preserves the blacklist.** Settings cannot be saved during a reveal; stale saves refresh the state and require reopening the editor.

The list is stored at `events/eoy2026/lottery/blacklistedTickets`. Public lookup returns only `lotteryEligible`, never the list. Deploy both callable changes before Hosting; an older lookup response without the flag hides the ticket panel until the backend is updated.

Blacklist validation (3 December 2026): 52 focused tests passed; full suite 102/103 with the existing import-validation wording failure. Angular compilation and production build passed with existing dashboard warnings. Fresh code review found no important defects. Browser and live Firebase behavior remain unverified; no deployment was performed.

# Shared admin lottery draw

Approved in conversation on 30 November 2026. Add an admin-only eight-prize draw page based on the supplied lucky-ticket.html: burgundy stage, gold marquee, animated ticket digits, prize board and fullscreen.

Updated eligibility: all attendee records regardless of registration or attendance status, with a nonblank unique ticket number. Each person and ticket may win once. Missing or ambiguous tickets are excluded and counted in the UI. Preserve leading zeros. Eight sequential prizes default to Eighth prize through Grand prize; pending prize names can be edited.

A confirmed redraw replaces one prize winner who did not come forward, records that result in history, and excludes them from all future draws. Attendance itself is not changed. Updated by user request: prize settings includes Clear draw results with an explicit confirmation. It clears winners, redraw history and exclusions for all admins, preserves saved prize names and attendance, and increments the revision to reject stale commands.

Approaches: browser-only persistence was rejected by the user; shared Firebase was selected to preserve results and coordinate administrators. Use an authenticated callable for reads and commands, and an event-root transaction for atomic eligibility, authorization, revision, draw and history updates. The page refreshes shared state every eight seconds. No database rule changes or direct browser writes are needed.

Admin authorization must be checked server-side, including at commit. Stale simultaneous commands fail and refresh the page. Never fabricate tickets; animation samples the eligible pool returned by the server. Empty pools block draws. Results survive refresh and all actions retain admin UID and timestamp.

Scope is source implementation and validation. Deployment commands must identify new Functions separately from Hosting; no automatic production reset or deployment.

## Lottery-only role (approved follow-up)

Add `lottery_operator`: active users can read draw results and draw/redraw. Updated requirement: prize settings and clearing results are admin-only. Their staff landing page contains Lucky Draw and sign-out only. They cannot use attendance, attendee exports or imports. Existing admin capabilities remain. Enforce lottery access in its callable and routes, deny attendee reads/writes in database rules, and keep import authorization admin-only. Provide a grant script for an existing Firebase Auth UID; do not grant a live account or deploy without a request.

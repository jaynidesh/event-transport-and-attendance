# Shared admin lottery draw

Approved in conversation on 30 November 2026. Add an admin-only five-prize draw page based on the supplied lucky-ticket.html: burgundy stage, gold marquee, animated ticket digits, prize board and fullscreen.

Eligibility is registrationStatus=attending AND attendance.status=present, with a nonblank unique ticket number. Each person and ticket may win once. Missing or ambiguous tickets are excluded and counted in the UI. Preserve leading zeros. Five sequential prizes default to Fifth prize through Grand prize; pending prize names can be edited.

A confirmed redraw replaces one prize winner who did not come forward, records that result in history, and excludes them from all future draws. Attendance itself is not changed. Updated by user request: prize settings includes Clear draw results with an explicit confirmation. It clears winners, redraw history and exclusions for all admins, preserves saved prize names and attendance, and increments the revision to reject stale commands.

Approaches: browser-only persistence was rejected by the user; shared Firebase was selected to preserve results and coordinate administrators. Use an authenticated callable for reads and commands, and an event-root transaction for atomic eligibility, authorization, revision, draw and history updates. The page refreshes shared state every five seconds. No database rule changes or direct browser writes are needed.

Admin authorization must be checked server-side, including at commit. Stale simultaneous commands fail and refresh the page. Never fabricate tickets; animation samples the eligible pool returned by the server. Empty pools block draws. Results survive refresh and all actions retain admin UID and timestamp.

Scope is source implementation and validation. Deployment commands must identify new Functions separately from Hosting; no automatic production reset or deployment.

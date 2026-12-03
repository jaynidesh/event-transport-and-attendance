# Lottery ticket blacklist

Status: approved by the user on 3 December 2026.

## Behavior

Administrators can maintain blacklisted lottery ticket numbers. Blacklisted attendees retain their transport details and the event notice, but their lottery ticket panel and ticket modal are unavailable. The server excludes blacklisted tickets from every new draw and redraw, including the animation preview pool.

## Approach

Recommended: add an admin-only **Blacklisted tickets** setting to the existing lottery screen, saved through the lottery callable. This reuses its authorization, revision checks and atomic event transaction. A separate administration page adds unnecessary navigation; a manually edited database list lacks a usable setting. The user has confirmed transport must remain visible; the implementation approach is proposed here for approval.

Accept comma-separated or newline-separated ticket numbers. Trim whitespace, ignore blank entries, deduplicate case-insensitively and preserve leading zeros. Match the attendee's stored `ticketNumber`, not their employee ID or the raw lookup input. Allow numbers to be entered before their attendee records are imported.

Store the list in the event's lottery state, with an empty list as the default for existing events. Only active admins may view/edit the setting. Operators and drawers receive eligibility counts and the filtered preview pool. Validate input on the server and recheck admin authority and revision inside the transaction. Block edits during an active reveal, following existing settings behavior.

Public lookup returns a lottery-eligibility flag while retaining transport details; it never exposes the blacklist. The frontend hides only the ticket panel and prevents opening the ticket modal for excluded results. Eligibility is checked again on every lookup; an already displayed ticket is not remotely recalled.

## Persistence and existing results

Clearing draw results preserves the blacklist. Removing a number restores eligibility subject to existing duplicate-ticket and previous-winner exclusions. Adding an existing winner does not silently change a completed result or its history: an admin can use the existing confirmed redraw action to replace that winner. Blacklist saves and draws share the same revision/transaction protection.

## Verification and release

Cover admin-only editing, stale saves, normalization and leading zeros, matching through employee-ID lookup, hidden ticket panel with retained transport, excluded draws/redraws/previews, reset persistence, removal and existing winners. Run relevant regression tests, the full suite and Angular compilation/build; report existing failures separately.

Update the lottery guide and release instructions. Deployment requires `functions:lottery`, `functions:lookupTransport` and Hosting. No database-rule change is expected. Implementation does not deploy, alter the live blacklist, run a draw or clear live results.

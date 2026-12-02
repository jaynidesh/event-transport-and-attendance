# Remote lottery trigger

Approved: a new `lottery_drawer` login gets a remote Draw winner button; the existing `lottery_operator` opens the lottery stage on the big screen. The remote button selects the next prize through the shared Firebase callable. The stage automatically animates and reveals the same saved winner. Admins retain settings/reset; operators retain their existing local draw/redraw controls; drawers may redraw a completed prize after confirmation, but cannot change settings, clear results, read attendance or import.

Keep the current 10-second animation. Persist a presentation ID, prize slot and server reveal deadline with each winner. Block further mutations until that reveal deadline, atomically with eligibility and revision checks. One-second polling delivers remote changes without new database read permissions. Refresh/reconnect during an active draw resumes its remaining time; completed historical draws display without replay. Hide the pending result from the stage board/history until reveal. Reduced-motion users wait for the same deadline without spinning digits.

Keep all previous eligibility, exclusions, history and clear-result protections. Provide a drawer grant command for an existing Auth UID. No deployment, live grants or real draws are authorized by implementation.

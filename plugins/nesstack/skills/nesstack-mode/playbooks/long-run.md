# Long run

Keep multi-phase or unattended work verifiable and resumable without reading
private transcripts or widening autonomy.

1. Read the delivery ceiling from trusted base or server configuration and write
   the ordered, independently verifiable phases. Use the matching playbook within
   each phase.
2. Keep one local append-only decision log with these columns: timestamp, phase,
   decision, reason, evidence pointer, result. Log choices, completed checks,
   pivots, reverts, and blockers, not every tool call.
3. Keep the log outside version control by default. Commit it only when a
   reviewer needs the trail, the project permits it, and it contains no secrets,
   personal data, or private transcripts.
4. At every checkpoint record the current commit, changed files, commands and
   outcomes, running processes owned by the run, next action, and open decisions.
5. To pause, stop owned processes cleanly, preserve evidence, and leave the
   checkpoint current. To resume, inspect the actual worktree and process state
   instead of trusting the old note; record a new entry before continuing.
6. Give each new phase or worker a fresh, explicit brief. The primary agent owns
   the final diff and verification even when work was delegated.
7. A blocker or protected decision pauses only the affected path when other
   authorized work can proceed safely. Never convert "unattended" into permission
   to merge a red, unreviewed, changed, or protected PR.
8. Finish each authorized PR through the delivery policy. Audit the decision log
   against actual artifacts and append a correction when an entry was wrong;
   never rewrite its history.

# Refactoring

Change structure without changing observable behavior.

1. Name the behavior that must remain identical and capture its current baseline
   with existing tests or a real-system probe.
2. Define the target shape and the smallest verifiable sequence. Apply
   `legacy-ratchet` to existing debt instead of rewriting everything at once.
3. Migrate callers in small units. Remove the old path once its callers and
   rollback requirements no longer need it; do not leave two lookalike paths for
   the next agent to confuse.
4. Run the same baseline after each unit. Tests assert caller-visible behavior,
   not the new internal structure.
5. Inspect the complete diff for accidental behavior changes and stale comments.
6. Deliver through `pr-as-evidence` and `review-before-merge`, merging
   autonomously only when the change is ordinary and the project permits it.

A refactor that intentionally changes behavior is a Feature with a refactoring
component, not a behavior-preserving change.

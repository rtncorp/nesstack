# Bug fix

Every shipped line traces to evidence. A speculative extra guard is another
hypothesis, not part of the fix.

1. Restate the symptom and reproduce it on the same user-facing surface when one
   exists. If the direct path cannot reproduce it, synthesize the trigger or add
   temporary instrumentation; say precisely why any remaining reproduction is
   indirect.
2. Write candidate hypotheses and the observation that would eliminate each.
   Binary-search the problem space with `measure-first`. Confirm the mechanism
   before editing the fix.
3. After two failed fixes based on the same assumption, stop and test that
   assumption directly.
4. Add a failing regression test first when there is a cheap, representative
   test path. Apply `prove-it-fails`; a test that cannot fail without the fix is
   not evidence.
5. Make the smallest root-cause fix. Remove changes whose supporting hypothesis
   was refuted.
6. Verify on the original surface: the old reproduction now passes and the
   regression test fails without the fix. Unit tests alone do not prove the
   user-visible bug is gone. Use `verify-real-app` when the project has no
   scripted way to drive that surface.
7. Follow `pr-as-evidence`: one focused PR, failing-then-passing output,
   remaining limits, review through `review-before-merge`, and autonomous merge
   only when the delivery policy permits it.

Reply with the symptom, mechanism, fix, exact evidence, and merged commit or
blocker. Mark an inconclusive or wrong-surface run as inconclusive, never as a
pass.

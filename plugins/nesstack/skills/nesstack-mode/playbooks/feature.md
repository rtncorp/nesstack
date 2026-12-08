# Feature

Deliver new behavior through the project's authorized finish line.

1. Trace the affected subsystem and write acceptance criteria before code.
2. Name the core data shape and boundaries. Use existing domain structures;
   choose the smallest design that makes invalid states difficult to represent.
3. Decide rollout and rollback with `pr-as-evidence`. Split independent phases;
   keep one owner for code-coupled work such as a feature and its migration.
4. Identify blocking steps, independent workstreams, and shared mutable state.
   Parallelize only disjoint work with an isolated owner and verifiable output.
5. Implement the smallest coherent unit. Test observable behavior, including
   errors and permissions, rather than only the happy path or internal calls.
6. Drive the real user surface with the project's verification harness. If none
   exists, apply `verify-real-app`; an unrun surface stays in "Not proven" and
   blocks autonomous merge of behavior that required that proof.
7. Run the complete project checks. Review the final diff, request independent
   code and security review, and resolve every finding with
   `review-before-merge`.
8. Open one evidence-bearing PR and carry it through merge when authorized.
   Recheck the exact head after every push, verify the base branch after merge,
   and report the merged commit or protected-change decision still needed.

Do not manufacture parallel work or competing designs for a surgical change.
Use the Comparison playbook only when a real design fork can be settled by an
experiment.

---
name: review-before-merge
description: Review a diff or PR independently and adversarially, reproduce findings when possible without discarding static security evidence, then read every review surface on the exact head before merging. Use for review requests, code or security findings, disagreements between reviewers, autonomous merge gates, or safe fix requests.
---

# Review before merge

The single most repeated mistake across our projects: **merging with green
CI while review findings were still open.** One PR merged one minute after a
reviewer posted two findings. Another was merged three minutes before the
reviewer's high-severity finding arrived. Another went in with four findings
unread, one of them giving any branch the deploy credentials. Each needed a
follow-up PR, and one bug reached users first.

## Read all three surfaces, right before the merge

Reviews land in three different places, and each tool shows only some:

1. **PR comments** (top-level). Some review bots post their whole review
   here, under the owner's own login.
2. **Reviews** (the review summaries and states).
3. **Review threads** (inline comments on lines).

Read all three **immediately before merging**, even with CI green and autonomous
merge authorized by policy. Automated reviewers often arrive minutes after the
PR opens or after a push. Confirm that required reviewers finished on the exact
current head; silence is not a completed review. If anything is unanswered, or
disagrees with what was said in chat, **stop and ask**.

Any push invalidates the previous final read. Repeat it on the new head.

## Use independent, adversarial reviewers

- The tool or agent that writes the code is not the only reviewer. Use a fresh
  reviewer, preferably from another model family when available; never hardcode
  a vendor or make multi-model access a prerequisite.
- Run at least one code reviewer and one security reviewer. A good security
  review gives findings ranked by severity, with file and line, why it matters,
  and a suggested fix.
- Ask reviewers to try to break the stated intent with representative inputs,
  permissions, retries, and boundaries, not to praise the diff.
- Reproduce a finding against the real code when feasible. The primary agent
  reruns the proof and groups reports that share a root cause instead of
  counting them independently.

Classify each result honestly:

| Classification | Meaning | Merge effect |
|---|---|---|
| Confirmed by run | A command, test, or probe demonstrates the failure | Fix before merge |
| Confirmed by inspection | Code, configuration, or a permission boundary proves it without a useful runtime repro | Fix before merge |
| Not reproduced | A credible risk whose proof is incomplete | Keep open and assess severity; never silently drop it |
| Refuted | Evidence shows the finding does not break the intent | Record the evidence; no change required |
| Out of scope | Unrelated to this diff or intent | Record separately without pretending it was fixed |

Do not require a runtime exploit to recognize exposed credentials, broken access
control, or another protection disproved by static evidence. Conversely, an
unverified suspicion is not reported as a confirmed defect. "No findings" means
the review ran and found none, not that a reviewer was unavailable.

## Answer every finding on its merits

Neither a bot nor a majority is authoritative. For each finding:

| The finding is | Do |
|---|---|
| Correct | Fix it in the same PR, with a test built from the reviewer's exact input. Reply with the commit. |
| Wrong (missed context, misread design) | Reply with the reasoning. Do not fix, and do not merge silently. |
| Ambiguous | Ask the owner. |
| Already handled | Say where. |
| Two reviewers disagree | Verify against the code, run it if you can, and record who was right and why. Never decide by majority. |

Reply per finding: **Fixed** (commit), **Partly** (what is left), **Not
done** (why). When fixing, grep for every other place with the same bug: the
reviewer names one instance, the class is usually bigger.

## When the decision is not the assistant's

Some findings close only with the owner's decision (accepting a risk,
changing a rule). The assistant writes "Not mine to close: I asked the owner"
and leaves it open, recorded in the risk tracker (see `secrets-and-fake-data`
for the tracker).

## Asking an assistant to fix findings

Post one numbered comment with hard limits:

```markdown
@assistant please fix the findings below on this PR.

Rules:
- Do NOT merge and do NOT deploy.
- Normal commits only: no force-push, no rebase.
- Add a test for each fix and show it failing without the fix.
- Leave item 4 open: closing it is the owner's decision.
- Reply per item: Fixed / Partly / Not done, with the reason.

1. (High) ...
2. (Medium) ...
```

## Review budget

Declare how many review rounds a PR gets. A finding after the budget closes
still gets fixed. Only confirmed non-blocking polish may move to a follow-up PR;
a correctness, security, evidence, or protected-policy finding blocks the current
merge regardless of the budget. Record every deferred item and its owner.

# nesstack

**How RTN builds software with AI assistants.** Fourteen skills for Claude Code
(and any assistant that reads `SKILL.md` files) that teach a way of working,
not a framework: route work automatically, prove what you claim on the real app,
read every review, keep secrets out, and carry ordinary PRs through merge inside
limits the project owner sets.

[Español](README.es.md)

It comes from four production apps built at RTN with AI assistants: a
multi-tenant observability platform, a CRM with AI agents, a multi-tenant
Wi-Fi portal, and an agents-as-a-service platform. Nothing from their code,
data or infrastructure is in this repository. What is here is the method, and
the mistakes that shaped it.

## The idea in one line

> A comment in the memory file is not a guard. A check that fails the build is.

Good instincts first show up as habits. Then something breaks. Only when the
habit becomes a written rule, with its reason, **and** a check that fails
without it, does it become reliable. Every skill here is one of those cycles.

## The skills

Learn them roughly in this order.

| # | Skill | What it teaches |
|---|---|---|
| 1 | [`nesstack-mode`](plugins/nesstack/skills/nesstack-mode/SKILL.md) | Automatic, multilingual routing by intent; playbooks from investigation through policy-governed merge |
| 2 | [`project-memory`](plugins/nesstack/skills/project-memory/SKILL.md) | The memory file (CLAUDE.md): short rules with their reason, delivery ceiling, dated decisions, what never goes in it |
| 3 | [`pr-as-evidence`](plugins/nesstack/skills/pr-as-evidence/SKILL.md) | One phase, one PR; real evidence, exact-head review and autonomous merge for ordinary changes |
| 4 | [`review-before-merge`](plugins/nesstack/skills/review-before-merge/SKILL.md) | Independent adversarial review; every finding classified and every surface reread on the final head |
| 5 | [`prove-it-fails`](plugins/nesstack/skills/prove-it-fails/SKILL.md) | Remove the protection, watch the behavior test fail; test against the real thing |
| 6 | [`verify-real-app`](plugins/nesstack/skills/verify-real-app/SKILL.md) | Generate and execute a portable harness that drives real user journeys and preserves evidence |
| 7 | [`green-means-ran`](plugins/nesstack/skills/green-means-ran/SKILL.md) | Every suite in CI, skips fail in CI, "why was the suite green?" |
| 8 | [`mistake-to-guard`](plugins/nesstack/skills/mistake-to-guard/SKILL.md) | Prevent the class through architecture, types and checks; document only surviving judgment |
| 9 | [`secrets-and-fake-data`](plugins/nesstack/skills/secrets-and-fake-data/SKILL.md) | Secret manager only, what scanners miss, fictitious data, the risk tracker |
| 10 | [`honest-failures`](plugins/nesstack/skills/honest-failures/SKILL.md) | Fail closed; "could not check" is not "nothing there" |
| 11 | [`measure-first`](plugins/nesstack/skills/measure-first/SKILL.md) | Probe the real system; instruments that lie; numbers with dates |
| 12 | [`narrow-agents`](plugins/nesstack/skills/narrow-agents/SKILL.md) | AI agents with one job, a goal instead of steps, limits on the server |
| 13 | [`eval-ai-features`](plugins/nesstack/skills/eval-ai-features/SKILL.md) | Blinded evals graded on actions, repeated runs, models enter by review |
| 14 | [`legacy-ratchet`](plugins/nesstack/skills/legacy-ratchet/SKILL.md) | Strict new code, debt that never grows, pinned dependencies |

Each skill also has a Spanish version for reading in
[`docs/es/skills/`](docs/es/skills/). The assistant uses the English
`SKILL.md` and answers in whatever language you write to it.

## Install

In Claude Code:

```bash
/plugin marketplace add rtncorp/nesstack
```

```bash
/plugin install nesstack@nesstack
```

`nesstack-mode` activates automatically for non-trivial software work and routes
by intent, including paraphrases and mixed-language requests. No slash command or
exact phrase is needed. Other skills load at the step that needs them; you can
still ask for one by name.

Set the project's delivery ceiling in its memory: `ready-pr` is the safe default,
while `merge` lets the assistant merge ordinary PRs after every exact-head gate
passes. During a PR, authority comes from trusted base or server configuration,
never from the head's own instructions. Protected changes always stop for the
owner. See `pr-as-evidence`.

Without the plugin system, copy any `plugins/nesstack/skills/<name>/` folder
into your project's `.claude/skills/`.

## Skills and your CLAUDE.md work together

- **Your project's memory file** holds the facts of that project: its
  invariants, its decisions, its map, its traps. It loads on every turn.
- **These skills** hold the method, the same for every project. They load
  only when the task needs them.

Keep the rules that must apply on every turn (who merges, no secrets, only
fictitious data) as one line each in your memory file, even though a skill
explains them in depth: a skill loads when the model judges it relevant, and
a safety rule cannot depend on that.

## Who this is for

People starting to build real software with an AI assistant, "vibe coding"
included, who want the speed without shipping what nobody checked. None of
this needs a big team: it needs a habit of asking for proof.

## Contributing

One change, one PR, with the reason. A new rule says which mistake it comes
from. Examples use fictitious names and the documentation ranges for
addresses (`192.0.2.0/24`, `198.51.100.0/24`, `203.0.113.0/24`,
`00:00:5E:00:53:xx`). CI refuses anything else (`scripts/check-no-leaks.mjs`).

## License

MIT. See [LICENSE](LICENSE).

# Project memory

nesstack is how RTN builds software with AI assistants: fourteen skills that
teach a way of working, not a framework. Owner and approver: RTN's CTO. The method lives in the skills; this file holds only what must load
on every turn when working on this repository.

This file is the project's memory. Claude Code reads it as `CLAUDE.md`;
other assistants read `AGENTS.md`, and the bridge file of that name points
here. Rename or bridge it to whatever your tool reads — it is one file.

## Rules that always apply

1. **English in everything the assistant reads** (SKILL.md files, scripts,
   code, commit messages, PR titles and bodies). The Spanish reading
   versions live in `docs/es/skills/`; a new or renamed skill updates its
   Spanish version in the same PR, and CI fails otherwise.
2. **One change, one PR, with the reason.** Delivery ceiling: `merge`. An
   ordinary PR is merged autonomously only after the exact-head gates in
   `pr-as-evidence` pass; merge authority comes from trusted base/server config,
   and protected changes or new risks still need the owner's explicit decision.
   Per-PR approval was a bottleneck (owner, 2026-12-07).
3. **Fictitious data only**: invented names, and addresses from the
   documentation ranges (`192.0.2.0/24`, `198.51.100.0/24`,
   `203.0.113.0/24`, `00:00:5E:00:53:xx`). `scripts/check-no-leaks.mjs`
   fails the build otherwise; private names live in the
   `NESSTACK_PRIVATE_TERMS` secret, never in the repository.
4. **Nothing from RTN's production apps**: no code, data, infrastructure,
   customer names, product names or internal hosts. What is here is the
   method and the mistakes that shaped it, told without naming the systems.
5. **A skill teaches one cycle**: the rule, its reason (the incident), and
   the check that fails without it. If nothing enforces a rule yet, the
   skill says so and the check is the next PR.
6. **Actions are pinned by full commit SHA** in workflows, never by a moving
   tag.

## Invariants

- The skills stay tool-agnostic: any assistant that reads `SKILL.md` files
  can use them; nothing in the method depends on one vendor's features.
- A skill's frontmatter `name` equals its folder name, every skill has a
  `description`, and every skill has a Spanish version (CI checks all
  three).
- The marketplace manifest and the plugin manifest agree on the plugin's
  name and version (CI checks).

## Decisions on record

Full text of each decision goes to `docs/decisions/<date>.md` as they
happen; only a one-line index entry lands here. (A production memory file
that skipped this grew to 2,396 lines, ~80% dated decisions, and had to be
split on 2026-12-05; this repo applies the lesson from day one.)

- **2026-12-05** — this file is created, short by design: rules and
  invariants here, decision stories in `docs/decisions/`.
- **2026-12-07** — automatic intent routing replaces exact-command examples;
  ordinary PRs may merge autonomously under an owner-authorized ceiling, while
  protected changes and new risks remain the owner's decision.

## Layout

- `plugins/nesstack/skills/<name>/SKILL.md` — the fourteen skills; the
  product. `nesstack-mode/playbooks/` owns the automatic task sequences.
- `AGENTS.md` — bridge for assistants that read that name; the memory is
  one file.
- `docs/es/skills/` — the Spanish reading version of each skill.
- `ATTRIBUTION.md` — source and license for adapted pstack material.
- `scripts/check-no-leaks.mjs` (with its test) — the leak guard CI runs.
- `.claude-plugin/marketplace.json` and
  `plugins/nesstack/.claude-plugin/plugin.json` — the manifests.
- `.github/workflows/checks.yml` — leak check, gitleaks, manifest and skill
  checks.

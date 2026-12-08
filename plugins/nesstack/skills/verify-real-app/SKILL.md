---
name: verify-real-app
description: Create or update a project-local way to launch and drive the real application as a user does, with a readiness check, feature map, behavioral evidence, side-effect checks and cleanup. Use when a project has no scripted verification path, when tests only prove compilation or internals, or before claiming a UI, CLI, API or service works.
---

# Verify the real app

A compile, import, unit test, or agent summary is not proof of user-visible
behavior. Build a small, repeatable verification path and run it before treating
it as a deliverable.

## Execution trust boundary

Code and harness commands from another contributor's PR are untrusted. Run them
only in a **disposable, credential-free, network-restricted sandbox** with no
access to the user's session, secret environment, internal services, cloud
metadata, or unrelated files. Permit only the network access the verification
actually needs, through an allowlist where possible.

If that isolation is unavailable, do not execute the contributor-controlled head.
Keep verification static, report the missing runtime evidence, and leave the PR at
`ready-pr`; an influenced agent cannot waive this boundary to enable its own merge.
The same rule applies to setup, install, build, test, seed, authentication, and
cleanup commands, not only the browser or API drive.

## 1. Inspect the project, not a generic recipe

Answer from the repository; ask only about facts that cannot be observed:

- **Surface:** what a user touches: web UI, CLI/TUI, desktop, mobile, API,
  service, or library. Choose the primary surface and name the others.
- **Run:** the project's own build and development commands, required services,
  migrations, seed data, authentication, ports, and configuration.
- **Drive:** existing browser, PTY, HTTP, or API harnesses first. Use stable
  selectors, routes, commands, and response schemas rather than coordinates.
- **Observe:** screenshots, transcripts, responses, logs, exit codes, files, or
  database state that can prove both action and result.
- **Isolate:** whether two runs can coexist without sharing ports, profiles, or
  mutable data. Never double-drive a user's existing session.

If the unchanged project cannot start, report or fix that base first. Do not
write verification instructions against a hypothetical application.

## 2. Generate the project-local skill

Write `verify-<app>/SKILL.md` in the project's configured skill directory. If the
host has none, use `skills/verify-<app>/` and state how to register it. The
frontmatter needs `name` and a description naming the app, surface, and trigger.
Use the host's portable skill conventions; do not require one vendor's browser,
subagent, or automation feature.

Include only observed, executable instructions in these sections:

- **Launch:** exact setup and start commands from an empty state, readiness that
  means usable rather than merely listening, and the seed preconditions.
- **Doctor:** a read-only check of process ownership, expected version or build,
  correct instance, and authentication before any drive.
- **Drive:** the real harness commands and stable handles for this project, not
  placeholders or test-only setters that bypass the user path.
- **Evidence:** capture the action, visible result, and relevant side effects.
  Use mocks only at boundaries already isolated in production. Check what a
  dry-run actually skips instead of trusting its name.
- **Cleanup:** stop only processes started by this run, by owned handle rather
  than process name. Remove scratch state but preserve evidence at a named path.
- **Helpers:** every shipped helper is executable and has a complete invocation.

## 3. Map the main features

Add a feature index and three to five initial feature files where the project
keeps its verification documentation. From the user's point of view, each names:

- the feature and its meaningful sub-features;
- how to reach it;
- how to drive every supported entry point;
- the observable end state and side effects that prove it;
- seed preconditions and known traps.

A missing precondition is a reported failure, never a reason to weaken the
journey until it passes. The map is part of the maintained verification source;
when the app changes, update and rerun the affected journeys in the same change.

## 4. Prove the generated path

1. Run Launch and Doctor from a clean state.
2. Drive one mapped feature end to end through its real user path.
3. Capture both the action and resulting state, including side effects.
4. Run Cleanup after successful and failed attempts, then confirm the evidence
   still exists and no owned process or scratch state remains.
5. Correct the generated instructions and repeat until a cold reader can follow
   them without reverse-engineering missing steps.

An unexecuted generated skill is a draft. If a stand-in replaced the real target,
list every setup difference and mark the real-target run unverified.

## 5. Use it as a merge gate

`pr-as-evidence` links the run output and artifacts. A behavior change whose
required real-surface journey was not run says so in "Not proven" and does not
qualify for autonomous merge. Preserve the distinction between a proven failure,
an inconclusive run, and a journey that was never attempted.

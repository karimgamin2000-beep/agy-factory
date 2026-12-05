---
name: factory-build
description: "Run the 5-stage agy-factory Build Line (brief -> plan -> code -> test/jidoka -> PR) with isolated workers and read-only anti-slop gates. Use when implementing a feature, fixing a bug, or shipping a verified PR without AI slop."
license: MIT
---

# Factory Build (`/factory-build`)

Execute a deterministic 5-stage software factory pipeline (`brief -> plan -> code -> test -> deploy`) using isolated worker contexts and read-only Jidoka gates so every feature or fix ships clean, tested, and slop-free.

## When to Invoke
Invoke this skill whenever the user wants to build, fix, or ship a feature through `agy-factory`. If the request is empty, ask for it and stop.

## Bundled References
Load each worker blueprint on demand from this skill's `references/` folder:
- [build-line.md](./references/build-line.md): 5-stage pipeline topology and floor manager rules
- [worker-intake.md](./references/worker-intake.md): Stage 1 (`brief`) read-only scoping worker
- [worker-architect.md](./references/worker-architect.md): Stage 2 (`plan`) minimal-diff architect
- [worker-builder.md](./references/worker-builder.md): Stage 3 (`code`) scoped implementer with Lint Green loop
- [worker-verifier.md](./references/worker-verifier.md): Stages 4 & 5 (`test` & `deploy`) execution proof worker

## Execution Protocol
1. **Load Policy & Branch Guard**:
   - Read `AGENTS.md`, `factory.policy.yaml`, and `REVIEW.md` (if missing, run `/setup-factory` first).
   - Ensure clean working tree (`git status --porcelain` empty; otherwise stop and report).
   - Create an isolated branch: `feat/factory-<slug>` (or `fix/factory-<slug>`, <= 40 chars, lowercase kebab-case) from updated `main`. Never commit directly to `main`.
2. **Stage 1 — Brief (`worker-intake`)**:
   - Dispatch `worker-intake` ([worker-intake.md](./references/worker-intake.md)) in an isolated read-only context to distill scope, non-goals, and acceptance criteria.
3. **Stage 2 — Plan (`worker-architect`)**:
   - Dispatch `worker-architect` ([worker-architect.md](./references/worker-architect.md)) to write `.factory-plan.md` (criteria `AC`, tests `T1..`, verification commands, captures/evidence, risks).
   - Run `jidoka-slop-guard` (and `jidoka-security-guard` if enabled) in **read-only** mode on `.factory-plan.md`. Stop if `FAIL`.
   - Present a 3-line summary of the plan.
4. **Stage 3 — Code (`worker-builder`)**:
   - Dispatch `worker-builder` ([worker-builder.md](./references/worker-builder.md)) to implement `.factory-plan.md` and tests, looping up to 5 times on `tests + lint + build` until all pass.
   - If `worker-builder` returns a Failure Report, stop immediately and present it.
5. **Stage 4 — Verify & Jidoka Gates (`worker-verifier` + Inspectors)**:
   - Dispatch `worker-verifier` ([worker-verifier.md](./references/worker-verifier.md)) to independently re-run tests, lint, build, and capture UI screenshots (`.factory-shots/*.png`) or CLI output.
   - Run `jidoka-slop-guard` and `jidoka-security-guard` (read-only) on the diff (`git diff main...HEAD`) and verification output.
   - If `FAIL (STOP THE LINE)`, route exact findings back to `worker-builder` and re-verify (max **2 cycles**; beyond 2 cycles, stop and report).
6. **Stage 5 — Deliver (PR, Never Auto-Merge)**:
   - Remove `.factory-plan.md` and temporary debug files; verify via `git status` that zero factory files were modified.
   - Commit with Conventional Commits (`feat:` / `fix:`) and push `HEAD`.
   - If `.factory-shots/*.png` exist, push them to the orphan `pr-screenshots` branch under `<branch>/` (never into `main`).
   - Open a PR (`gh pr create --base main`) with the emoji-free Verification Report. **Never merge automatically**; present the PR link and check results to the human.

---
name: factory-build
description: Main Agent Plugin to run the agy-factory Build Line (branch -> plan -> code -> test/jidoka -> PR) without AI Slop.
trigger: /factory-build
---

# Main Agent Plugin: `/factory-build`

## When to Invoke
Invoke this skill whenever the user wants to build, fix, or ship a feature through `agy-factory`. If the request is empty, ask for it and stop.

## Execution Protocol
1. **Load Policy & Branch Guard**:
   - Read `AGENTS.md`, `factory.policy.yaml`, and `REVIEW.md`.
   - Ensure clean working tree (`git status --porcelain` empty; otherwise stop and report).
   - Create an isolated branch: `feat/factory-<slug>` (or `fix/factory-<slug>`, <= 40 chars, lowercase kebab-case) from updated `main`. Never commit directly to `main`.
2. **Stage 1 — Brief (`worker-intake`)**:
   - Dispatch `worker-intake` in an isolated read-only context to distill scope, non-goals, and acceptance criteria.
3. **Stage 2 — Plan (`worker-architect`)**:
   - Dispatch `worker-architect` to write `.factory-plan.md` (criteria `AC`, tests `T1..`, verification commands, captures/evidence, risks).
   - Run `jidoka-slop-guard` (and `jidoka-security-guard` if enabled) in **read-only** mode on `.factory-plan.md`. Stop if `FAIL`.
   - Present a 3-line summary of the plan.
4. **Stage 3 — Code (`worker-builder`)**:
   - Dispatch `worker-builder` to implement `.factory-plan.md` and tests, looping up to 5 times on `tests + lint + build` until all pass.
   - If `worker-builder` returns a Failure Report, stop immediately and present it.
5. **Stage 4 — Verify & Jidoka Gates (`worker-verifier` + Inspectors)**:
   - Dispatch `worker-verifier` to independently re-run tests, lint, build, and capture UI screenshots (`.factory-shots/*.png`) or CLI output.
   - Run `jidoka-slop-guard` and `jidoka-security-guard` (read-only) on the diff (`git diff main...HEAD`) and verification output.
   - If `FAIL (STOP THE LINE)`, route exact findings back to `worker-builder` and re-verify (max **2 cycles**; beyond 2 cycles, stop and report).
6. **Stage 5 — Deliver (PR, Never Auto-Merge)**:
   - Remove `.factory-plan.md` and temporary debug files; verify via `git status` that zero factory files were modified.
   - Commit with Conventional Commits (`feat:` / `fix:`) and push `HEAD`.
   - If `.factory-shots/*.png` exist, push them to the orphan `pr-screenshots` branch under `<branch>/` (never into `main`).
   - Open a PR (`gh pr create --base main`) with the emoji-free Verification Report. **Never merge automatically**; present the PR link and check results to the human.

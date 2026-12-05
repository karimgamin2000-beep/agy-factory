---
name: factory-retro
description: "Audit recent Pull Requests and commits to diagnose recurring friction or AI slop and propose minimal improvements to factory instructions without relaxing Immutable Rules. Use after shipping PRs or when running a retrospective."
license: MIT
---

# Factory Retro

Analyze the last N PRs (default: 5) and recent commits to identify recurring friction, AI slop, or pipeline failures—and propose minimal, targeted improvements to factory instructions.

## Forbidden
- **Never modify or relax Immutable Rules** in `AGENTS.md`, `CLAUDE.md`, or `factory.policy.yaml`.
- **Never apply changes without explicit human approval.**
- If there is no PR or commit history to analyze, state that clearly and propose nothing.

## Procedure
1. **Collect Facts (Read-Only)**:
   - Run `git log --oneline -n 50`.
   - Run `gh pr list --state all --limit <N> --json number,title,state,url`.
   - Inspect relevant PRs with `gh pr view <num> --json body,comments,reviews,files`.
   - Look for: human follow-up fixes (`fix:` after a PR), closed-unmerged PRs, builder retry loops, or Jidoka `FAIL` verdicts.
2. **Diagnose Root Cause**:
   Keep only recurring or costly issues and map each to its exact target file:
   - Incomplete plan or missing edge-case tests -> `worker-architect.md`
   - Repeated implementation/test bugs -> `worker-builder.md`
   - Missed defect or weak proof -> `worker-verifier.md` or `jidoka-*.md`
   - Ambiguous rule -> `AGENTS.md` / `REVIEW.md`
   - Broken delivery flow -> `factory-build/SKILL.md`
3. **Propose Minimal Diffs**:
   For each finding, present: the observation (with PR/commit link), target file, and a short diff. Prefer clarifying or deleting a rule over adding a new one.

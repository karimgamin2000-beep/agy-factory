---
name: factory-retro
description: Audit recent commits and PRs to propose targeted, minimal improvements to agy-factory workers, inspectors, and rules.
trigger: /factory-retro
---

# Main Agent Plugin: `/factory-retro`

## Objective
Analyze the last N PRs (default: 5) and recent commits to identify recurring friction, slop, or pipeline failures—and propose minimal, concrete improvements to the factory.

## Forbidden
- **Never modify or relax Immutable Rules** in `AGENTS.md` / `CLAUDE.md` / `factory.policy.yaml`.
- **Never apply changes without explicit human approval.**
- If there is no PR/commit history to analyze, state that clearly and propose nothing.

## Procedure
1. **Collect Facts (Read-Only)**:
   - Run `git log --oneline -n 50`
   - Run `gh pr list --state all --limit <N> --json number,title,state,url`
   - Inspect relevant PRs with `gh pr view <num> --json body,comments,reviews,files`
   - Look for: human follow-up fixes (`fix:` after a PR), closed-unmerged PRs, builder retry loops, or Jidoka `FAIL` verdicts.
2. **Diagnose Root Cause**:
   Keep only recurring or costly issues and map each to its exact file:
   - Incomplete plan or missing edge-case tests -> `workers/architect.md`
   - Repeated implementation/test bugs -> `workers/builder.md`
   - Missed defect or weak proof -> `workers/verifier.md` or `inspectors/jidoka-*.md`
   - Ambiguous rule -> `AGENTS.md` / `REVIEW.md`
   - Broken delivery flow -> `plugins/factory-build.md`
3. **Propose Minimal Diffs**:
   For each finding, present: the observation (with PR/commit link), target file, and a short diff. Prefer clarifying or deleting a rule over adding a new one.

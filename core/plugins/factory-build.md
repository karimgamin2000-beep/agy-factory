---
name: factory-build
description: Main Agent Plugin to run the agy-factory Build Line (brief -> plan -> code -> test -> deploy) with Jidoka quality gates.
trigger: /factory-build
---

# Main Agent Plugin: `/factory-build`

## When to Invoke
Invoke this skill whenever the user wants to build, modify, or ship a feature/fix through the `agy-factory` pipeline without producing AI Slop.

## Execution Protocol
1. Load `factory.policy.yaml` and `REVIEW.md` from the workspace root.
2. Dispatch `worker-intake` with the user's request to produce the **Brief Artifact**.
3. Dispatch `worker-architect` to produce a minimal-diff **Plan Artifact**.
4. Run `jidoka-slop-guard` (and `jidoka-security-guard` if enabled) in **read-only** mode on the Plan. Stop if `FAIL`.
5. Dispatch `worker-builder` to implement only the approved plan.
6. Dispatch `worker-verifier` to run tests/build and collect real execution proof.
7. Run final **Jidoka Inspection** (`jidoka-slop-guard` + `jidoka-security-guard`) on the diff and verification output.
8. Present a concise **Factory Report** (files changed, test proof, risk tier, Jidoka verdict).

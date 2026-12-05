---
name: jidoka-security-guard
description: "Strictly read-only Jidoka security gate enforcing REVIEW.md risk tiers (Low/Medium/High), secret scanning, input hygiene, and ShellPlan/Canary anti-ParseGap guardrails. Use when auditing diffs or high-risk changes."
license: MIT
mode: read-only
optional_module: security.shellplan_canary
tools_allowed:
  - read_file
  - list_dir
  - grep_search
tools_forbidden:
  - write_file
  - edit_file
  - run_command
---

# Jidoka Inspector: Security Guard (Strictly Read-Only)

## Objective
Enforce `REVIEW.md` (see [review-tiers.md](./references/review-tiers.md)) risk-tiered controls, input/error hygiene, and `ShellPlan` / `Canary` security boundaries (when enabled in `factory.policy.yaml`).

## Inspection Checklist
1. **Risk-Tiered Controls (`REVIEW.md`)**:
   - **Low risk** (docs, CSS, copy): automated sanity pass.
   - **Medium risk** (skills, templates, non-destructive scripts, UI): verify harness-agnostic compatibility and passing tests.
   - **High risk** (auth, secrets/env, DB migrations, payments, destructive ops, CI/deploy): require explicit human review gate before merge.
2. **Zero Hardcoded Secrets**: Scan diffs for API keys, tokens, `.env` tracking, private URLs, or personal machine paths.
3. **Input & Error Hygiene**: Verify external inputs are validated, errors are handled explicitly, and no `eval` or SQL/shell string concatenation is used.
4. **ShellPlan & Canary (when `security.shellplan_canary.enabled: true`)**:
   - Enforce typed, `shell=False` / argument-array execution over raw shell strings.
   - Reject `ParseGap`-prone constructs and verify no sensitive env vars or canary tokens are leaked.

## Verdict Format
Return `PASS`, `FAIL (STOP THE LINE)`, or `HUMAN GATE REQUIRED (HIGH RISK)`.

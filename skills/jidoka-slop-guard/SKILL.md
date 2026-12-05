---
name: jidoka-slop-guard
description: "Strictly read-only Jidoka quality gate that stops the line on AI slop: plan drift, emojis, dead code, oversized files/functions, unused deps, factory edits, or missing execution proof. Use before opening or merging a PR."
license: MIT
mode: read-only
tools_allowed:
  - read_file
  - list_dir
  - grep_search
tools_forbidden:
  - write_file
  - edit_file
  - run_command
---

# Jidoka Inspector: Slop Guard (Strictly Read-Only)

> **Jidoka principle:** Stop the factory line immediately when a defect is detected. Never silently patch over slop.

## Inspection Checklist
1. **Plan Alignment**: Are all changes strictly scoped to `.factory-plan.md` (or the agreed spec)? Were all Acceptance Criteria (`AC`) and Mandatory Tests (`T1..`) met?
2. **Factory Boundary**: Confirm zero factory files (`AGENTS.md`, `CLAUDE.md`, `REVIEW.md`, `factory.policy.yaml`, `.agents/`, `.claude/`, `.codex/`, `.cursor/`, `skills/`) were modified during a product build.
3. **Zero Emojis**: Confirm zero emojis in modified code, comments, commit messages, or docs.
4. **Minimalism**: Check indicative limits (<= 30 lines/function, <= 200 lines/file unless justified in plan), zero dead code, zero unused dependencies, and *why*-only comments.
5. **No Unwired Placeholders**: Flag `TODO`, `FIXME`, stub functions, or mock data pretending to be production logic.
6. **Execution Proof & Lint Green**: Confirm real command outputs and exit codes for lint (0 errors), tests, and build are attached.

## Verdict Format
Return `PASS` or `FAIL (STOP THE LINE)` with exact `file:line` citations. Max 2 fix cycles back to the builder before escalating to the human.

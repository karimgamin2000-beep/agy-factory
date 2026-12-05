# Review Instructions — agy-factory

## Risk-tiered controls
Apply review depth proportionally to change risk:
- **Low risk** (copy, docs, CSS, comments, non-functional examples): automated checks + quick sanity pass; no manual gate required.
- **Medium risk** (skills, pipeline templates, non-destructive scripts, UI components): verify harness-agnostic compatibility, `SKILL.md`/`AGENTS.md` clarity, and passing validation/tests.
- **High risk** (auth, secrets/env handling, database/migrations, payments, destructive file ops, deploy/CI workflows): mandatory human review before merge; verify zero hardcoded secrets and safe fallback/reversibility.

## Important findings
Report as **Important**:
- Any hardcoded API key, token, or secret in code, templates, or logs
- Broken harness-agnostic compatibility (e.g., rules or paths tied exclusively to one OS/agent without fallback)
- Unhandled errors in pipeline stages (`brief -> plan -> code -> test -> deploy`)
- Destructive file operations (`rm -rf`, permanent delete instead of trash/archive)
- Missing or broken GitHub Pages build/deployment paths

## Do not report
- Formatting already handled by Prettier / ESLint / Ruff
- Generated build artifacts (`dist/`, `.next/`, `node_modules/`, `.tmp/`)

## Always check
- New agent skills or pipeline templates include clear `SKILL.md` / `AGENTS.md` instructions
- Changes stay open-source safe and free of commercial/private credentials
- Existing tests or validation scripts pass after changes

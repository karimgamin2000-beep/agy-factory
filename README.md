# agy-factory

> **Mantra:** *Build a software factory that doesn't produce AI Slop.*

[Version française (README.fr.md)](./README.fr.md)

`agy-factory` is an open-source, non-commercial software factory kit **100% optimized for Google Antigravity (`agy`)**, while staying **harness-agnostic** for Claude Code, Codex, and Cursor.

## 5-Step Architecture Blueprint

1. **Workers** (`core/workers/`): Isolated-context specialists (`intake`, `architect`, `builder`, `verifier`).
2. **Factory Lines** (`core/lines/`): Deterministic `build-line` (`brief -> plan -> code -> test -> deploy`).
3. **Jidoka Inspectors** (`core/inspectors/`): Strictly **read-only** gates (`jidoka-slop-guard` & `jidoka-security-guard`) that stop the line on bloat, dead code, unused dependencies, or missing execution proof.
4. **Main Agent Plugin** (`core/plugins/factory-build.md`): On-demand `/factory-build` trigger.
5. **Triggers**: Manual `/factory-build` invocation + GitHub Actions CI/Pages automation.

## Quickstart

Initialize `agy-factory` in any project using Node.js (>= 18, zero external dependencies):

```bash
# Antigravity (agy) native setup (default)
npx github:karimgamin2000-beep/agy-factory init --harness agy

# Multi-harness setup (agy + Claude Code + Codex + Cursor)
npx github:karimgamin2000-beep/agy-factory init --harness all

# Disable optional ShellPlan/Canary security module
npx github:karimgamin2000-beep/agy-factory init --harness agy --no-security

# Validate Jidoka read-only gates and policies
npx github:karimgamin2000-beep/agy-factory validate
```

## Security & Review Guardrails

- **Risk-Tiered Review** ([REVIEW.md](./REVIEW.md)): Low / Medium / High risk controls.
- **ShellPlan & Canary**: Enabled by default in `factory.policy.yaml` (`security.shellplan_canary.enabled: true`), configurable to `false` if needed.

## License

MIT — Open-source & non-commercial.

# agy-factory — Agent Operating Instructions

> Mantra: **Build a software factory that doesn't produce AI Slop.**

This repository is self-hosted using its own 5-Step Architecture Blueprint:
1. **Workers** (`core/workers/`): Isolated-context specialists (`intake`, `architect`, `builder`, `verifier`).
2. **Factory Lines** (`core/lines/`): Deterministic end-to-end procedures (`build-line`: `brief -> plan -> code -> test -> deploy`).
3. **Jidoka Inspectors** (`core/inspectors/`): Strictly **read-only** quality & security gates (`jidoka-slop-guard`, `jidoka-security-guard`).
4. **Main Agent Plugin** (`core/plugins/`): On-demand entry point (`/factory-build`).
5. **Triggers**: Manual invocation, CI validation (`.github/workflows/ci.yml`), and GitHub Pages deployment (`.github/workflows/pages.yml`).

## Non-Negotiable Rules (Anti-Slop)
- Keep diffs minimal. Never add speculative abstractions, dead code, or unused dependencies.
- Never claim a task is complete without running `npm test` and `npm run validate` with passing output.
- Respect `REVIEW.md` risk tiers for every change.
- Never hardcode secrets, tokens, or user-specific local paths.

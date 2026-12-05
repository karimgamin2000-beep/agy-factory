---
name: setup-factory
description: "Initialize any repository as an anti-slop AI software factory with AGENTS.md, ABOUT.md, REVIEW.md, and factory.policy.yaml. Use when onboarding a repo for autonomous AI coding agents or setting up agy-factory."
license: MIT
---

# Setup Factory

Onboard any repository into an anti-slop, agent-ready software factory with clear context boundaries, immutable rules, and verification commands.

## When to Invoke
- Onboarding a new or existing codebase for AI coding agents (`Antigravity`, `Claude Code`, `OpenAI Codex`, `Grok Build`, `GitHub Copilot`, `Devin`, `Cline`, `OpenCode`).
- Initializing `AGENTS.md`, `ABOUT.md`, `REVIEW.md`, and `factory.policy.yaml`.

## Workflow

1. **Inspect the repository**:
   - Check `package.json`, `pyproject.toml`, `README.md`, directory layout, and existing test/lint/build commands.
   - Check whether `agy-factory` CLI is available; if Node >= 18 is present, you may run `npx github:karimgamin2000-beep/agy-factory setup-factory --target . --eslint`. Otherwise, follow steps 2-5 directly using the bundled references.
2. **Create `factory.policy.yaml` and `REVIEW.md`** (if missing):
   - Copy or adapt [policy-template.yaml](./references/policy-template.yaml) to `factory.policy.yaml`.
   - Copy or adapt [review-tiers.md](./references/review-tiers.md) to `REVIEW.md`.
3. **Create or update `ABOUT.md`**:
   - Document project purpose, stack, entry points, out-of-scope boundaries, and exact `Test`, `Lint`, and `Build` commands so isolated workers never guess.
4. **Create or link `AGENTS.md`**:
   - Declare Immutable Rules (zero emojis, minimal diffs <= 30 lines/function and <= 200 lines/file, *why*-only comments, never modify factory files during `/factory-build`).
   - Instruct every agent to read `ABOUT.md` and `REVIEW.md` before planning or coding.
5. **Verify readiness**:
   - Run the project's test, lint, and build commands (and `npx github:karimgamin2000-beep/agy-factory validate` / `lint` / `readiness` if installed) to confirm everything passes cleanly.

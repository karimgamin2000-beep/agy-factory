# agy-factory

> **Mantra:** *Build a software factory that doesn't produce AI Slop.*

[Version française (README.fr.md)](./README.fr.md)

Open-source software factory kit optimized for **AI coding agents** — especially **Antigravity (`agy`)**, as well as **Claude Code**, **Codex**, and **Cursor**. One request produces a verified Pull Request you review before merging.

```text
Request -> intake -> architect -> builder -> verifier + Jidoka -> Pull Request -> Human merge
           (brief)   (.factory-   (code +    (tests, lint,        (never auto-
                      plan.md)     tests)     read-only audit)     merged)
```

## Quickstart

Requires Node.js >= 18 (zero external dependencies) and `gh` CLI for PR delivery:

```bash
# Recommended: initialize the project with AGENTS.md, ABOUT.md, and all agent skills
npx github:karimgamin2000-beep/agy-factory setup-factory --harness agent --eslint

# Or initialize factory files only
npx github:karimgamin2000-beep/agy-factory init --harness agent

# Update managed skills & workers later without overwriting ABOUT.md or AGENTS.md
npx github:karimgamin2000-beep/agy-factory update

# Validate, lint ("Lint Green"), and score Agent Readiness
npx github:karimgamin2000-beep/agy-factory validate
npx github:karimgamin2000-beep/agy-factory lint
npx github:karimgamin2000-beep/agy-factory readiness
```

## Usage

- `/setup-factory` (or `agy-factory setup-factory`): creates `AGENTS.md`, `ABOUT.md` (stack, commands, architecture), `README.md` (if missing), `REVIEW.md`, and `factory.policy.yaml`, and links `AGENTS.md` to `ABOUT.md` and `README.md`.
- `/factory-build <request>`: creates `feat/factory-<slug>`, writes `.factory-plan.md`, codes & tests (up to 5 retries) until **Lint Green**, runs read-only Jidoka gates (`jidoka-slop-guard` & `jidoka-security-guard`), and opens a PR.
- `/factory-retro`: audits recent commits/PRs and proposes minimal improvements to factory files.
- `agy-factory update [--check]`: checks or refreshes managed skills/workers/inspectors from the installed `agy-factory` version without touching your project's `ABOUT.md` or `AGENTS.md`.

## Rules & Security

- **Immutable Rules** (`AGENTS.md` / `factory.policy.yaml`): zero emojis, minimal code (<= 30 lines/fn, <= 200 lines/file), *why*-only comments, never edit factory files during `/factory-build`.
- **Guardrails**: risk-tiered checks ([REVIEW.md](./REVIEW.md)) + `ShellPlan` / `Canary` enabled by default (`--no-security` to disable).

## License

MIT — Open-source.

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
# Install for all supported AI agents (Antigravity, Claude Code, Codex, Cursor)
npx github:karimgamin2000-beep/agy-factory init --harness agent

# Validate Jidoka read-only gates and policies
npx github:karimgamin2000-beep/agy-factory validate
```

## Usage

- `/factory-build <request>`: creates `feat/factory-<slug>`, writes `.factory-plan.md`, codes & tests (up to 5 retries), runs read-only Jidoka gates (`jidoka-slop-guard` & `jidoka-security-guard`), and opens a PR.
- `/factory-retro`: audits recent commits/PRs and proposes minimal improvements to factory files.

## Rules & Security

- **Immutable Rules** (`AGENTS.md` / `factory.policy.yaml`): zero emojis, minimal code (<= 30 lines/fn, <= 200 lines/file), *why*-only comments, never edit factory files during `/factory-build`.
- **Guardrails**: risk-tiered checks ([REVIEW.md](./REVIEW.md)) + `ShellPlan` / `Canary` enabled by default (`--no-security` to disable).

## License

MIT — Open-source.

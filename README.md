# agy-factory

> **Mantra:** *Build a software factory that doesn't produce AI Slop.*

[Version française (README.fr.md)](./README.fr.md)

Open-source software factory packaged as composable **Agent Skills** (`agentskills.io` / `skills.sh`) and a zero-dependency Node >= 18 CLI — installable in one command into **Antigravity (`agy`)**, **Claude Code**, **OpenAI Codex**, **Grok Build**, **GitHub Copilot**, **Devin**, **Cline**, **OpenCode**, and 20+ coding agents.

```text
Request -> intake -> architect -> builder -> verifier + Jidoka -> Pull Request -> Human merge
           (brief)   (.factory-   (code +    (tests, lint,        (never auto-
                      plan.md)     tests)     read-only audit)     merged)
```

## Quickstart (30-second setup)

### 1. Install the Skills (`skills.sh` — Recommended)

Install all 5 self-contained skills directly into any supported coding agent:

```bash
npx skills add karimgamin2000-beep/agy-factory
```

Or install a single skill on demand:

```bash
npx skills add karimgamin2000-beep/agy-factory --skill factory-build
npx skills add karimgamin2000-beep/agy-factory --skill jidoka-slop-guard
```

<details>
<summary><strong>Claude Code / Codex / Copilot Plugins</strong></summary>

```bash
# Claude Code
claude plugin marketplace add karimgamin2000-beep/agy-factory
claude plugin install agy-factory@agy-factory

# OpenAI Codex
codex plugin marketplace add karimgamin2000-beep/agy-factory
codex plugin add agy-factory@agy-factory

# GitHub Copilot
copilot plugin marketplace add karimgamin2000-beep/agy-factory
copilot plugin install agy-factory@agy-factory
```

</details>

<details>
<summary><strong>Programmatic CLI (Lint Green, Readiness &amp; Project Onboarding)</strong></summary>

Requires Node.js >= 18 (zero external dependencies) and `gh` CLI for PR delivery:

```bash
# Initialize AGENTS.md, ABOUT.md, REVIEW.md, factory.policy.yaml, and ESLint preset
npx github:karimgamin2000-beep/agy-factory setup-factory --harness agent --eslint

# Update managed skills & workers without overwriting ABOUT.md or AGENTS.md
npx github:karimgamin2000-beep/agy-factory update

# Validate specs/skills, lint ("Lint Green"), and audit Agent Readiness (0-100)
npx github:karimgamin2000-beep/agy-factory validate
npx github:karimgamin2000-beep/agy-factory lint
npx github:karimgamin2000-beep/agy-factory readiness
```

</details>

## Skills Catalog (`skills/`)

| Skill | Purpose | Mode |
| :--- | :--- | :--- |
| [`setup-factory`](./skills/setup-factory/SKILL.md) | Onboard a repo with `AGENTS.md`, `ABOUT.md`, `REVIEW.md`, and `factory.policy.yaml` | `read-write` |
| [`factory-build`](./skills/factory-build/SKILL.md) | 5-stage Build Line (`brief -> plan -> code -> test -> PR`) with bundled workers | `orchestrator` |
| [`factory-retro`](./skills/factory-retro/SKILL.md) | Audit recent PRs/commits and propose minimal factory improvements | `read-only` |
| [`jidoka-slop-guard`](./skills/jidoka-slop-guard/SKILL.md) | Halt on plan drift, emojis, dead code, oversized files, or missing proof | `read-only` |
| [`jidoka-security-guard`](./skills/jidoka-security-guard/SKILL.md) | Enforce `REVIEW.md` risk tiers, secret checks, and `ShellPlan`/`Canary` rules | `read-only` |

## Rules & Security

- **Immutable Rules** (`AGENTS.md` / `factory.policy.yaml`): zero emojis, minimal code (<= 30 lines/fn, <= 200 lines/file), *why*-only comments, never edit factory files during `/factory-build`.
- **Guardrails**: risk-tiered checks ([REVIEW.md](./REVIEW.md)) + `ShellPlan` / `Canary` enabled by default (`--no-security` to disable).

## License

MIT — Open-source.

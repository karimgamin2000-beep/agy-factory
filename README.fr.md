# agy-factory

> **Mantra :** *Construire une usine logicielle qui ne produit pas d'AI Slop.*

[English version (README.md)](./README.md)

Usine logicielle open-source empaquetée comme **Agent Skills** (`agentskills.io` / `skills.sh`) avec un CLI Node >= 18 zéro dépendance — installable en une commande dans **Antigravity (`agy`)**, **Claude Code**, **OpenAI Codex**, **Grok Build**, **GitHub Copilot**, **Devin**, **Cline**, **OpenCode** et plus de 20 agents.

```text
Besoin -> intake  -> architect -> builder -> verifier + Jidoka -> Pull Request -> Merge humain
          (cadrage)  (.factory-   (code +    (tests, lint,        (jamais auto-
                      plan.md)     tests)     audit read-only)     mergé)
```

## Démarrage rapide (30 secondes)

### 1. Installer les skills (`skills.sh` — Recommandé)

Installe les 5 skills autonomes directement dans n'importe quel agent compatible :

```bash
npx skills add karimgamin2000-beep/agy-factory
```

Ou installe un skill précis à la demande :

```bash
npx skills add karimgamin2000-beep/agy-factory --skill factory-build
npx skills add karimgamin2000-beep/agy-factory --skill jidoka-slop-guard
```

<details>
<summary><strong>Plugins Claude Code / Codex / GitHub Copilot</strong></summary>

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
<summary><strong>CLI Programmatique (Lint Green, Readiness &amp; Onboarding)</strong></summary>

Prérequis : Node.js >= 18 (zéro dépendance externe) et `gh` CLI pour l'ouverture des PR :

```bash
# Initialiser AGENTS.md, ABOUT.md, REVIEW.md, factory.policy.yaml et preset ESLint
npx github:karimgamin2000-beep/agy-factory setup-factory --harness agent --eslint

# Mettre à jour les skills et workers sans écraser ABOUT.md ni AGENTS.md
npx github:karimgamin2000-beep/agy-factory update

# Valider les skills, linter ("Lint Green") et auditer l'Agent Readiness (0-100)
npx github:karimgamin2000-beep/agy-factory validate
npx github:karimgamin2000-beep/agy-factory lint
npx github:karimgamin2000-beep/agy-factory readiness
```

</details>

## Catalogue des skills (`skills/`)

| Skill | Rôle | Mode |
| :--- | :--- | :--- |
| [`setup-factory`](./skills/setup-factory/SKILL.md) | Initialiser un dépôt avec `AGENTS.md`, `ABOUT.md`, `REVIEW.md` et `factory.policy.yaml` | `read-write` |
| [`factory-build`](./skills/factory-build/SKILL.md) | Chaîne en 5 étapes (`brief -> plan -> code -> test -> PR`) avec workers embarqués | `orchestrator` |
| [`factory-retro`](./skills/factory-retro/SKILL.md) | Auditer les dernières PR/commits et proposer des améliorations minimales | `read-only` |
| [`jidoka-slop-guard`](./skills/jidoka-slop-guard/SKILL.md) | Bloquer dérives de plan, emojis, code mort, fichiers trop longs ou absence de preuve | `read-only` |
| [`jidoka-security-guard`](./skills/jidoka-security-guard/SKILL.md) | Appliquer `REVIEW.md`, scan de secrets et garde-fous `ShellPlan`/`Canary` | `read-only` |

## Règles & Sécurité

- **Règles immuables** (`AGENTS.md` / `factory.policy.yaml`) : zéro emoji, code minimal (<= 30 lignes/fonction, <= 200 lignes/fichier), commentaires *pourquoi* uniquement, interdiction de modifier l'usine pendant `/factory-build`.
- **Garde-fous** : revue par niveau de risque ([REVIEW.md](./REVIEW.md)) + `ShellPlan` / `Canary` activés par défaut (`--no-security` pour désactiver).

## Licence

MIT — Open source.

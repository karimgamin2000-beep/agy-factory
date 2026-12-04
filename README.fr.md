# agy-factory

> **Mantra :** *Construire une usine logicielle qui ne produit pas d'AI Slop.*

[English version (README.md)](./README.md)

Kit d'usine logicielle open-source optimisé pour les **agents de code IA** — en particulier **Antigravity (`agy`)**, mais aussi **Claude Code**, **Codex** et **Cursor**. Un besoin en une phrase produit une Pull Request vérifiée, que tu relis avant de merger.

```text
Besoin -> intake  -> architect -> builder -> verifier + Jidoka -> Pull Request -> Merge humain
          (cadrage)  (.factory-   (code +    (tests, lint,        (jamais auto-
                      plan.md)     tests)     audit read-only)     mergé)
```

## Démarrage rapide

Prérequis : Node.js >= 18 (zéro dépendance externe) et `gh` CLI pour l'ouverture des PR :

```bash
# Recommandé : initialiser le projet avec AGENTS.md, ABOUT.md, README.md et les skills
npx github:karimgamin2000-beep/agy-factory setup-factory --harness agent --eslint

# Ou installer uniquement les fichiers factory pour tous les agents
npx github:karimgamin2000-beep/agy-factory init --harness agent

# Mettre à jour les skills et workers sans écraser ABOUT.md ni AGENTS.md
npx github:karimgamin2000-beep/agy-factory update

# Valider, linter ("Lint Green") et auditer l'Agent Readiness (0-100)
npx github:karimgamin2000-beep/agy-factory validate
npx github:karimgamin2000-beep/agy-factory lint
npx github:karimgamin2000-beep/agy-factory readiness
```

## Utilisation

- `/setup-factory` (ou `agy-factory setup-factory`) : génère `AGENTS.md`, `ABOUT.md`, `README.md` (si absent), `REVIEW.md` et `factory.policy.yaml`, et relie `AGENTS.md` à `ABOUT.md` et `README.md`.
- `/factory-build <besoin>` : crée `feat/factory-<slug>`, écrit `.factory-plan.md`, code et teste (max 5 tentatives) jusqu'au **Lint Green**, passe les contrôles Jidoka en lecture seule (`jidoka-slop-guard` & `jidoka-security-guard`), puis ouvre une PR.
- `/factory-retro` : analyse les derniers commits/PR et propose des améliorations minimales de l'usine.
- `agy-factory update [--check]` : vérifie ou rafraîchit les skills/workers/inspectors sans toucher à `ABOUT.md` ni `AGENTS.md`.

## Règles & Sécurité

- **Règles immuables** (`AGENTS.md` / `factory.policy.yaml`) : zéro emoji, code minimal (<= 30 lignes/fonction, <= 200 lignes/fichier), commentaires *pourquoi* uniquement, interdiction de modifier l'usine pendant `/factory-build`.
- **Garde-fous** : revue par niveau de risque ([REVIEW.md](./REVIEW.md)) + `ShellPlan` / `Canary` activés par défaut (`--no-security` pour désactiver).

## Ce qu'`agy-factory` apporte en plus de l'open source existant

La plupart des kits open source sont limités à un seul agent (ex. Claude Code uniquement), livrés comme des dépôts templates à cloner, ou reposent uniquement sur des consignes Markdown souples. `agy-factory` combine workflow agentique et garde-fous mécaniques :

| Capacité | Kits open source classiques | `agy-factory` |
| :--- | :--- | :--- |
| **Agents supportés** | Mono-agent (`.claude/` uniquement) | **Multi-harness** (`agy`, `claude`, `codex`, `cursor`) via `--harness agent` |
| **Distribution** | Dépôt template à cloner | **CLI Node >= 18 zéro dépendance** (`setup-factory`, `init`, `update`) |
| **Qualité du code** | Consignes Markdown souples | **Hard guardrails** : `agy-factory lint` (boucle "Lint Green") + preset `--eslint` |
| **Audit de préparation** | Estimation manuelle | **`agy-factory readiness` (0-100)** évaluant tests, lint, CI et règles |
| **Revue & Sécurité** | Prompt de revue générique | **Inspecteurs Jidoka `read-only`** (`validate`), [REVIEW.md](./REVIEW.md) par risque, `ShellPlan`/`Canary` |
| **Onboarding & MàJ** | Documentation manuelle | **`setup-factory`** (`AGENTS.md` + `ABOUT.md` + `README.md`) & `update` non-destructif |

## Licence

MIT — Open source.

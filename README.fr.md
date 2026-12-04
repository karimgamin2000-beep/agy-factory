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
# Installation unique pour les agents IA (Antigravity, Claude Code, Codex, Cursor)
npx github:karimgamin2000-beep/agy-factory init --harness agent

# Valider les portes Jidoka read-only et les règles
npx github:karimgamin2000-beep/agy-factory validate
```

## Utilisation

- `/factory-build <besoin>` : crée `feat/factory-<slug>`, écrit `.factory-plan.md`, code et teste (max 5 tentatives), passe les contrôles Jidoka en lecture seule (`jidoka-slop-guard` & `jidoka-security-guard`), puis ouvre une PR.
- `/factory-retro` : analyse les derniers commits/PR et propose des améliorations minimales de l'usine.

## Règles & Sécurité

- **Règles immuables** (`AGENTS.md` / `factory.policy.yaml`) : zéro emoji, code minimal (<= 30 lignes/fonction, <= 200 lignes/fichier), commentaires *pourquoi* uniquement, interdiction de modifier l'usine pendant `/factory-build`.
- **Garde-fous** : revue par niveau de risque ([REVIEW.md](./REVIEW.md)) + `ShellPlan` / `Canary` activés par défaut (`--no-security` pour désactiver).

## Licence

MIT — Open source.

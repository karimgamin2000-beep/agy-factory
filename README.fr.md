# agy-factory

> **Mantra :** *Construire une usine logicielle qui ne produit pas d'AI Slop.*

[English version (README.md)](./README.md)

`agy-factory` est un kit d'usine logicielle open-source et non commercial **optimisé à 100 % pour Google Antigravity (`agy`)**, tout en restant **multi-harnais** (Claude Code, Codex, Cursor).

## Architecture en 5 Étapes

1. **Workers** (`core/workers/`) : Spécialistes en fenêtres de contexte isolées (`intake`, `architect`, `builder`, `verifier`).
2. **Factory Lines** (`core/lines/`) : Pipeline déterministe `build-line` (`brief -> plan -> code -> test -> deploy`).
3. **Jidoka Inspectors** (`core/inspectors/`) : Portes strictement **read-only** (`jidoka-slop-guard` & `jidoka-security-guard`) qui arrêtent la ligne en cas de bloat, code mort, dépendance inutile ou absence de preuve d'exécution.
4. **Main Agent Plugin** (`core/plugins/factory-build.md`) : Déclencheur `/factory-build` à la demande.
5. **Triggers** : Invocation manuelle `/factory-build` + automatisation CI/Pages via GitHub Actions.

## Démarrage Rapide

Initialisez `agy-factory` dans n'importe quel projet avec Node.js (>= 18, zéro dépendance externe) :

```bash
# Configuration native Antigravity (agy)
npx github:karimgamin2000-beep/agy-factory init --harness agy

# Configuration multi-harnais (agy + Claude Code + Codex + Cursor)
npx github:karimgamin2000-beep/agy-factory init --harness all

# Désactiver le module optionnel ShellPlan/Canary
npx github:karimgamin2000-beep/agy-factory init --harness agy --no-security

# Valider les portes Jidoka read-only et les policies
npx github:karimgamin2000-beep/agy-factory validate
```

## Sécurité & Garde-fous

- **Revue par niveau de risque** ([REVIEW.md](./REVIEW.md)) : Contrôles Low / Medium / High risk.
- **ShellPlan & Canary** : Activé par défaut dans `factory.policy.yaml` (`security.shellplan_canary.enabled: true`), désactivable via `--no-security`.

## Licence

MIT — Open-source & non commercial.

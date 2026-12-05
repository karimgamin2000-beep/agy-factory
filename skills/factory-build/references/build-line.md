---
name: build-line
description: End-to-end 5-stage Build Line (brief -> plan -> code -> test -> deploy) with read-only Jidoka gates.
stages:
  - brief
  - plan
  - code
  - test
  - deploy
---

# Factory Line: `build-line`

## Pipeline Flow
```
[Trigger: /factory-build]
   │
   ▼
1. BRIEF ──▶ worker-intake (read-only)
   │
   ▼
2. PLAN  ──▶ worker-architect (read-only) ──▶ [Gate: jidoka-slop-guard + jidoka-security-guard]
   │
   ▼
3. CODE  ──▶ worker-builder (scoped write) ──▶ [Hard Gate: agy-factory lint ("Lint Green")]
   │
   ▼
4. TEST  ──▶ worker-verifier (exec proof + readiness) ──▶ [Gate: jidoka-slop-guard (anti-bloat, zero dead code)]
   │
   ▼
5. DEPLOY ─▶ worker-verifier + REVIEW.md risk gate ──▶ Final Report
```

## Floor Manager Rules (Antigravity `agy` Optimized)
- Each worker and inspector runs in its **own isolated context window** to prevent main-session compaction.
- Jidoka Inspectors run **read-only** (`write_file` and `edit_file` disabled) so reviewers can never mutate code silently.
- If any Jidoka Inspector returns `FAIL`, the line stops immediately and routes the exact findings back to the responsible worker.
- Use `/learn` after a run to refine worker/inspector specs if friction or slop patterns were observed.

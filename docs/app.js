const I18N = {
  en: {
    navFactories: 'Factories',
    navOverview: 'Dashboard & Loop',
    navAgents: 'Workers & Agents',
    navRuns: 'Build Line Runs',
    navScorers: 'Jidoka Scorers',
    navDefinition: 'Factory definition',
    navConfigurator: 'Configurator',
    statusReady: 'Zero-bloat • MIT Open Source',
    btnDocs: 'Docs',
    btnRunInit: '▶ Init Factory',
    heroTitle: "Build a software factory that doesn't produce AI Slop",
    heroSub:
      '100% optimized for Google Antigravity (agy) subagents, while staying harness-agnostic for Claude Code, Codex, and Cursor.',
    s1Title: 'Isolated Specialists',
    s1Desc: 'Intake, Architect, Builder, and Verifier run in isolated context windows.',
    s2Title: 'Build Line',
    s2Desc: 'Deterministic 5-stage pipeline: brief → plan → code → test → deploy.',
    s3Title: 'Read-Only Gates',
    s3Desc: 'Slop Guard & Security Guard stop the line on bloat, dead code, or missing proof.',
    s4Title: '/factory-build',
    s4Desc: 'Single entry point that dispatches workers and returns a verified Factory Report.',
    s5Title: 'On-Demand & CI',
    s5Desc: 'Triggered via /factory-build or automated GitHub Actions Jidoka validation.',
    noticeText: 'Zero-dependency Node.js CLI compiles the core spec into native harness formats.',
    thHarness: 'Harness',
    thOutput: 'Generated Artifacts',
    thIsolation: 'Isolation Mode',
    thStatus: 'Status',
    agentsTitle: 'Workers & Agents',
    agentsSub:
      'Each worker runs with explicit tool boundaries so inspectors can never mutate code silently.',
    runsTitle: 'Build Line Runs',
    runsSub:
      'Traceability across every stage (brief → plan → code → test → deploy) with Jidoka gate outcomes.',
    thTask: 'Task / Pipeline Run',
    thStage: 'Stage',
    thTrigger: 'Trigger',
    thVerdict: 'Verdict',
    scorersTitle: 'Jidoka Scorers',
    scorersSub:
      'Automated read-only inspectors that halt the line on surplus code, unverified claims, or security risks.',
    thScorer: 'Inspector',
    thScore: 'Score',
    thEvidence: 'Evidence',
    thMode: 'Mode',
    defTitle: 'Factory definition',
    defSub: 'Declarative YAML & Markdown definitions versioned right inside your repository.',
    cfgTitle: 'Interactive Factory Configurator',
    cfgSub:
      'Select your target harnesses and Jidoka policies to generate your CLI command and config.',
    cfgHarnessLabel: 'Target Harness(es)',
    cfgPoliciesLabel: 'Jidoka & Security Policies',
    optSlop: 'Minimal diffs & zero dead code (Slop Guard)',
    optSecurity: 'REVIEW.md + ShellPlan/Canary security module',
    btnDownload: 'Download factory.policy.yaml',
    btnCopy: 'Copy CLI Command',
    tabTree: 'Generated Files',
  },
  fr: {
    navFactories: 'Factories',
    navOverview: 'Dashboard & Boucle',
    navAgents: 'Workers & Agents',
    navRuns: 'Runs Build Line',
    navScorers: 'Inspecteurs Jidoka',
    navDefinition: 'Définition Factory',
    navConfigurator: 'Configurateur',
    statusReady: 'Zéro-bloat • Open Source MIT',
    btnDocs: 'Docs',
    btnRunInit: '▶ Init Factory',
    heroTitle: "Construire une usine logicielle qui ne produit pas d'AI Slop",
    heroSub:
      'Optimisée à 100 % pour les sous-agents Google Antigravity (agy), tout en restant multi-harnais pour Claude Code, Codex et Cursor.',
    s1Title: 'Spécialistes Isolés',
    s1Desc: 'Intake, Architect, Builder et Verifier tournent dans des contextes isolés.',
    s2Title: 'Build Line',
    s2Desc: 'Pipeline déterministe en 5 phases : brief → plan → code → test → deploy.',
    s3Title: 'Portes Read-Only',
    s3Desc: 'Slop Guard & Security Guard arrêtent la ligne en cas de bloat ou code mort.',
    s4Title: '/factory-build',
    s4Desc: 'Point d’entrée unique qui orchestre les workers et renvoie un rapport vérifié.',
    s5Title: 'À la demande & CI',
    s5Desc: 'Déclenché via /factory-build ou validation Jidoka automatique GitHub Actions.',
    noticeText: 'Le CLI Node.js zéro-dépendance compile la spec vers chaque harnais natif.',
    thHarness: 'Harnais',
    thOutput: 'Artefacts Générés',
    thIsolation: 'Mode d’Isolation',
    thStatus: 'Statut',
    agentsTitle: 'Workers & Agents',
    agentsSub:
      'Chaque worker possède des permissions d’outils explicites : les inspecteurs restent strictement en lecture seule.',
    runsTitle: 'Runs Build Line',
    runsSub:
      'Traçabilité complète de chaque étape (brief → plan → code → test → deploy) et verdicts Jidoka.',
    thTask: 'Tâche / Run Pipeline',
    thStage: 'Étape',
    thTrigger: 'Déclencheur',
    thVerdict: 'Verdict',
    scorersTitle: 'Inspecteurs Jidoka',
    scorersSub:
      'Inspecteurs automatisés read-only qui stoppent la ligne en cas de code superflu ou preuve manquante.',
    thScorer: 'Inspecteur',
    thScore: 'Score',
    thEvidence: 'Preuve / Constat',
    thMode: 'Mode',
    defTitle: 'Définition Factory',
    defSub: 'Définitions YAML & Markdown déclaratives versionnées directement dans votre dépôt.',
    cfgTitle: 'Configurateur Interactif',
    cfgSub:
      'Sélectionnez vos harnais cibles et policies Jidoka pour générer votre commande CLI et votre config.',
    cfgHarnessLabel: 'Harnais Cible(s)',
    cfgPoliciesLabel: 'Policies Jidoka & Sécurité',
    optSlop: 'Diffs minimaux & zéro code mort (Slop Guard)',
    optSecurity: 'Module sécurité REVIEW.md + ShellPlan/Canary',
    btnDownload: 'Télécharger factory.policy.yaml',
    btnCopy: 'Copier la commande CLI',
    tabTree: 'Fichiers Générés',
  },
};

const WORKERS = {
  intake: {
    meta: {
      name: 'worker-intake',
      role: 'Brief & Policy Intake Worker',
      mode: 'read-only',
      stage: 'brief',
      tools_allowed: 'read_file, list_dir, grep_search',
    },
    body: `# Worker: Intake (Stage 1 — brief)

Transform an ambiguous user request into a crisp, bounded engineering brief grounded in factory.policy.yaml and REVIEW.md.

- Inspect only relevant files (no broad unfocused reads).
- Classify risk tier (low / medium / high) per REVIEW.md.
- Define out-of-scope boundaries to prevent AI slop.
- Stop the line if requirements are contradictory.`,
  },
  architect: {
    meta: {
      name: 'worker-architect',
      role: 'Minimal-Diff Architecture & Plan Worker',
      mode: 'read-only',
      stage: 'plan',
      tools_allowed: 'read_file, list_dir, grep_search',
    },
    body: `# Worker: Architect (Stage 2 — plan)

Design the smallest, cleanest implementation plan without speculative abstractions or unused dependencies.

- List exact files to create or modify.
- Reuse existing project primitives before proposing packages.
- Define exact test/build commands for worker-verifier.
- Submit Plan Artifact to jidoka-slop-guard before coding.`,
  },
  builder: {
    meta: {
      name: 'worker-builder',
      role: 'Scoped Implementation Worker',
      mode: 'read-write',
      stage: 'code',
      tools_allowed: 'read_file, write_file, edit_file, list_dir',
    },
    body: `# Worker: Builder (Stage 3 — code)

Execute the approved Plan Artifact with minimal, surgical diffs and zero AI slop.

- Implement only the files listed in the approved plan.
- Preserve unrelated comments, docstrings, and conventions.
- Never use destructive delete commands (rm -rf).
- Escalate back to architect if scope expands.`,
  },
  verifier: {
    meta: {
      name: 'worker-verifier',
      role: 'Execution Proof & Deploy Readiness Worker',
      mode: 'verify-exec',
      stage: 'test, deploy',
      tools_allowed: 'read_file, run_command',
    },
    body: `# Worker: Verifier (Stages 4 & 5 — test & deploy)

Prove that the implementation works in reality by running tests, linters, and build checks—never by assumption.

- Run exact test/build commands from the plan.
- Capture real exit codes and concise output summaries.
- Stop the line and route failures back to worker-builder.`,
  },
};

const DEFINITIONS = {
  policy: `version: 1
mantra: "Build a software factory that doesn't produce AI Slop"
primary_harness: agy
supported_harnesses:
  - agy
  - claude
  - codex
  - cursor

anti_slop:
  minimal_diffs: true
  forbid_dead_code: true
  forbid_unused_dependencies: true
  require_execution_proof: true

jidoka:
  enforce_read_only_inspectors: true
  stop_line_on_failure: true
  risk_tiered_review: true

security:
  shellplan_canary:
    enabled: true
    typed_actions_only: true
    canary_leak_detection: true`,
  review: `# Review Instructions — agy-factory

## Risk-tiered controls
- Low risk (docs, CSS, copy): automated checks + quick sanity pass.
- Medium risk (skills, templates, scripts, UI): verify harness-agnostic compatibility & passing tests.
- High risk (auth, secrets, DB, payments, destructive ops, CI/deploy): mandatory human review gate.

## Always check
- Zero hardcoded API keys, tokens, or private paths.
- Existing tests and validation scripts pass after changes.`,
  buildLine: `# Factory Line: build-line

[Trigger: /factory-build]
  └─ 1. BRIEF  -> worker-intake (read-only)
  └─ 2. PLAN   -> worker-architect (read-only) -> [Jidoka Gate]
  └─ 3. CODE   -> worker-builder (scoped write)
  └─ 4. TEST   -> worker-verifier (exec proof)  -> [Jidoka Gate]
  └─ 5. DEPLOY -> REVIEW.md risk gate -> Final Factory Report`,
  plugin: `# Main Agent Plugin: /factory-build

1. Load factory.policy.yaml and REVIEW.md.
2. Dispatch worker-intake -> Brief Artifact.
3. Dispatch worker-architect -> Plan Artifact.
4. Run read-only Jidoka Inspectors on Plan.
5. Dispatch worker-builder -> scoped diff.
6. Dispatch worker-verifier -> real test/build proof.
7. Run final Jidoka Inspection and emit Factory Report.`,
};

let currentLang = 'en';
let currentView = 'overview';
let selectedHarnesses = new Set(['agy']);
let activeTab = 'tree';

function switchView(viewId) {
  currentView = viewId;
  for (const el of document.querySelectorAll('.view-panel')) {
    el.classList.toggle('active', el.id === `view-${viewId}`);
  }
  for (const btn of document.querySelectorAll('.nav-item')) {
    btn.classList.toggle('active', btn.getAttribute('data-view') === viewId);
  }
  const activeNav = document.querySelector(`.nav-item[data-view="${viewId}"] .nav-item-left`);
  if (activeNav) {
    document.getElementById('breadcrumb-current').textContent = activeNav.textContent.trim();
  }
  document.getElementById('sidebar').classList.remove('open');
}

function renderWorker(key) {
  const w = WORKERS[key];
  const pane = document.getElementById('worker-spec-pane');
  const rows = Object.entries(w.meta)
    .map(([k, v]) => `<tr><th>${k}</th><td class="mono">${v}</td></tr>`)
    .join('');
  pane.innerHTML = `<table class="frontmatter-table">${rows}</table><div class="code-block">${w.body}</div>`;
}

function renderDefinition(key) {
  document.getElementById('def-code').textContent = DEFINITIONS[key];
}

function getHarnessArg() {
  if (selectedHarnesses.size === 4) return 'all';
  return [...selectedHarnesses].join(',');
}

function buildPolicyText() {
  const security = document.getElementById('opt-security').checked;
  const harnesses = [...selectedHarnesses];
  return [
    '# agy-factory Policy Configuration',
    'version: 1',
    'mantra: "Build a software factory that doesn\'t produce AI Slop"',
    `primary_harness: ${harnesses.includes('agy') ? 'agy' : harnesses[0]}`,
    'supported_harnesses:',
    ...harnesses.map((h) => `  - ${h}`),
    '',
    'anti_slop:',
    '  minimal_diffs: true',
    '  forbid_dead_code: true',
    '  forbid_unused_dependencies: true',
    '  require_execution_proof: true',
    '',
    'jidoka:',
    '  enforce_read_only_inspectors: true',
    '  stop_line_on_failure: true',
    '  risk_tiered_review: true',
    '',
    'security:',
    '  shellplan_canary:',
    `    enabled: ${security}`,
    '    typed_actions_only: true',
    '    canary_leak_detection: true',
  ].join('\n');
}

function buildFileTree() {
  const security = document.getElementById('opt-security').checked;
  const files = ['AGENTS.md', 'REVIEW.md', 'factory.policy.yaml'];

  if (selectedHarnesses.has('agy')) {
    files.push(
      '.agents/skills/factory-build/SKILL.md',
      '.agents/skills/jidoka-slop-guard/SKILL.md',
      ...(security ? ['.agents/skills/jidoka-security-guard/SKILL.md'] : []),
      '.agents/workers/intake.md',
      '.agents/workers/architect.md',
      '.agents/workers/builder.md',
      '.agents/workers/verifier.md',
      '.agents/lines/build-line.md'
    );
  }
  if (selectedHarnesses.has('claude')) {
    files.push(
      'CLAUDE.md',
      '.claude/commands/factory-build.md',
      '.claude/agents/worker-intake.md',
      '.claude/agents/worker-architect.md',
      '.claude/agents/worker-builder.md',
      '.claude/agents/worker-verifier.md',
      '.claude/agents/jidoka-slop-guard.md',
      ...(security ? ['.claude/agents/jidoka-security-guard.md'] : [])
    );
  }
  if (selectedHarnesses.has('codex')) {
    files.push(
      '.codex/skills/factory-build/SKILL.md',
      '.codex/skills/jidoka-slop-guard/SKILL.md',
      ...(security ? ['.codex/skills/jidoka-security-guard/SKILL.md'] : [])
    );
  }
  if (selectedHarnesses.has('cursor')) {
    files.push(
      '.cursor/rules/agy-factory.mdc',
      '.cursor/rules/jidoka-slop-guard.mdc',
      ...(security ? ['.cursor/rules/jidoka-security-guard.mdc'] : [])
    );
  }

  return files.map((f) => `+ ${f}`).join('\n');
}

function renderConfigurator() {
  const security = document.getElementById('opt-security').checked;
  const harnessArg = getHarnessArg();
  const secFlag = security ? '' : ' --no-security';
  document.getElementById('cli-cmd').textContent =
    `npx github:karimgamin2000-beep/agy-factory init --harness ${harnessArg}${secFlag}`;

  document.getElementById('preview-output').textContent =
    activeTab === 'tree' ? buildFileTree() : buildPolicyText();
}

function applyLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  const dict = I18N[lang];
  for (const el of document.querySelectorAll('[data-i18n]')) {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) el.textContent = dict[key];
  }
  switchView(currentView);
}

// Event Listeners
for (const btn of document.querySelectorAll('.nav-item[data-view]')) {
  btn.addEventListener('click', () => switchView(btn.getAttribute('data-view')));
}

document.getElementById('cta-init-btn').addEventListener('click', () => switchView('configurator'));
document.getElementById('mobile-menu-btn').addEventListener('click', () => {
  document.getElementById('sidebar').classList.toggle('open');
});
document.getElementById('lang-toggle').addEventListener('click', () => {
  applyLanguage(currentLang === 'en' ? 'fr' : 'en');
});

document.getElementById('worker-tree').addEventListener('click', (e) => {
  const btn = e.target.closest('[data-worker]');
  if (!btn) return;
  for (const b of document.querySelectorAll('#worker-tree .tree-btn')) {
    b.classList.toggle('active', b === btn);
  }
  renderWorker(btn.getAttribute('data-worker'));
});

document.getElementById('def-tree').addEventListener('click', (e) => {
  const btn = e.target.closest('[data-def]');
  if (!btn) return;
  for (const b of document.querySelectorAll('#def-tree .tree-btn')) {
    b.classList.toggle('active', b === btn);
  }
  renderDefinition(btn.getAttribute('data-def'));
});

document.getElementById('harness-chips').addEventListener('click', (e) => {
  const btn = e.target.closest('[data-harness]');
  if (!btn) return;
  const h = btn.getAttribute('data-harness');
  if (selectedHarnesses.has(h) && selectedHarnesses.size === 1) return;
  if (selectedHarnesses.has(h)) selectedHarnesses.delete(h);
  else selectedHarnesses.add(h);
  btn.classList.toggle('active', selectedHarnesses.has(h));
  renderConfigurator();
});

document.getElementById('opt-security').addEventListener('change', renderConfigurator);

for (const tabBtn of document.querySelectorAll('[data-tab]')) {
  tabBtn.addEventListener('click', () => {
    activeTab = tabBtn.getAttribute('data-tab');
    for (const b of document.querySelectorAll('[data-tab]')) {
      b.classList.toggle('active', b === tabBtn);
    }
    renderConfigurator();
  });
}

document.getElementById('btn-copy-cmd').addEventListener('click', async () => {
  const cmd = document.getElementById('cli-cmd').textContent;
  await navigator.clipboard.writeText(cmd);
});

document.getElementById('btn-download-policy').addEventListener('click', () => {
  const blob = new Blob([buildPolicyText() + '\n'], { type: 'text/yaml' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'factory.policy.yaml';
  a.click();
  URL.revokeObjectURL(url);
});

// Initialize views
renderWorker('intake');
renderDefinition('policy');
renderConfigurator();

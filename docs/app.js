const I18N = {
  en: {
    heroBadge: 'OPEN-SOURCE • ANTIGRAVITY (AGY) OPTIMIZED • HARNESS-AGNOSTIC',
    heroTitle: "Build a <span>Software Factory</span><br />that doesn't produce AI Slop",
    heroSub:
      'A zero-bloat Markdown + CLI kit that turns Antigravity (agy), Claude Code, Codex, and Cursor into a disciplined Build Line with isolated workers and read-only Jidoka inspectors.',
    ctaConfigure: 'Configure Your Factory',
    ctaBlueprint: 'Explore 5-Step Blueprint',
    bpTitle: '5-Step Architecture Blueprint',
    bpSub:
      'Designed for Google Antigravity (agy) subagents and compiled cleanly for every major coding agent.',
    step1Title: 'Isolated Workers',
    step1Desc:
      'Intake, Architect, Builder, and Verifier run in isolated context windows to prevent session compaction.',
    step2Title: 'Build Line',
    step2Desc: 'Deterministic 5-stage flow: brief → plan → code → test → deploy. No skipped steps.',
    step3Title: 'Read-Only Gates',
    step3Desc:
      'Slop Guard & Security Guard run strictly read-only and stop the line on bloat, dead code, or missing proof.',
    step4Title: '/factory-build',
    step4Desc:
      'One skill/command entry point that dispatches workers and returns a verified Factory Report.',
    step5Title: 'On-Demand & CI',
    step5Desc:
      'Trigger manually via /factory-build or automatically via GitHub Actions Jidoka validation.',
    cfgTitle: 'Interactive Factory Configurator',
    cfgSub:
      'Pick your coding agent harness and Jidoka policies to generate your CLI command and policy file.',
    cfgHarnessLabel: 'Target Harness(es)',
    cfgPoliciesLabel: 'Jidoka & Security Policies',
    optSlop: 'Minimal diffs & zero dead code (Slop Guard)',
    optSecurity: 'REVIEW.md + ShellPlan/Canary security module',
    btnDownload: 'Download factory.policy.yaml',
    btnCopy: 'Copy CLI Command',
    tabTree: 'Generated Files',
  },
  fr: {
    heroBadge: 'OPEN-SOURCE • OPTIMISÉ ANTIGRAVITY (AGY) • MULTI-HARNAIS',
    heroTitle: 'Construisez une <span>Usine Logicielle</span><br />sans AI Slop',
    heroSub:
      'Un kit Markdown + CLI zéro-bloat qui transforme Antigravity (agy), Claude Code, Codex et Cursor en une Build Line disciplinée avec workers isolés et inspecteurs Jidoka read-only.',
    ctaConfigure: 'Configurer votre Usine',
    ctaBlueprint: 'Explorer le Blueprint 5 étapes',
    bpTitle: 'Architecture en 5 Étapes',
    bpSub:
      'Conçue pour les sous-agents Google Antigravity (agy) et compilée proprement pour chaque agent de codage.',
    step1Title: 'Workers Isolés',
    step1Desc:
      'Intake, Architect, Builder et Verifier tournent dans des fenêtres de contexte isolées pour éviter la compaction.',
    step2Title: 'Build Line',
    step2Desc:
      'Pipeline déterministe en 5 phases : brief → plan → code → test → deploy. Aucune étape sautée.',
    step3Title: 'Portes Read-Only',
    step3Desc:
      'Slop Guard et Security Guard sont strictement en lecture seule et arrêtent la ligne en cas de bloat ou code mort.',
    step4Title: '/factory-build',
    step4Desc:
      'Un point d’entrée unique qui orchestre les workers et renvoie un rapport de factory vérifié.',
    step5Title: 'À la demande & CI',
    step5Desc:
      'Déclenchement manuel via /factory-build ou validation Jidoka automatique via GitHub Actions.',
    cfgTitle: 'Configurateur Interactif',
    cfgSub:
      'Choisissez votre harnais et vos policies Jidoka pour générer votre commande CLI et votre fichier de configuration.',
    cfgHarnessLabel: 'Harnais Cible(s)',
    cfgPoliciesLabel: 'Policies Jidoka & Sécurité',
    optSlop: 'Diffs minimaux & zéro code mort (Slop Guard)',
    optSecurity: 'Module sécurité REVIEW.md + ShellPlan/Canary',
    btnDownload: 'Télécharger factory.policy.yaml',
    btnCopy: 'Copier la commande CLI',
    tabTree: 'Fichiers Générés',
  },
};

let currentLang = 'en';
let selectedHarnesses = new Set(['agy']);
let activeTab = 'tree';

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
    if (dict[key]) el.innerHTML = dict[key];
  }
}

document.getElementById('lang-toggle').addEventListener('click', () => {
  applyLanguage(currentLang === 'en' ? 'fr' : 'en');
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

renderConfigurator();

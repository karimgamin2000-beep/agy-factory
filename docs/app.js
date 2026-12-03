const I18N = {
  en: {
    skipLink: 'Skip to main content',
    navBuildLine: 'Build Line',
    navArchitecture: 'Architecture',
    navHarnesses: 'Harnesses',
    navQuickstart: 'Quickstart',
    heroTitle: "Build a software factory that doesn't produce AI Slop.",
    heroLead:
      'An open-source, zero-dependency kit for Google Antigravity (agy), Claude Code, Codex, and Cursor. Isolated workers, deterministic build stages, and read-only Jidoka gates.',
    ctaStart: 'Configure CLI',
    ctaDocs: 'Read Documentation',
    factZeroDep: 'Zero npm dependencies (Node.js ≥ 18)',
    factReadOnly: 'Strictly read-only Jidoka inspectors',
    factNonComm: 'Open-source & non-commercial',
    btnCopyShort: 'Copy',
    btnCopied: 'Copied',
    lineTitle: 'Deterministic 5-Stage Build Line',
    lineSub:
      'Every /factory-build run moves through five explicit stages. Inspect any stage to see its worker, context boundary, and Jidoka stop condition.',
    archTitle: 'Isolated Workers & Read-Only Jidoka Gates',
    archSub:
      'Separation of duties prevents context bloat and silent regressions: workers build inside scoped windows, while inspectors only audit and halt the line.',
    workersHeading: '4 Isolated Workers',
    workerIntake:
      'Turns raw user intent into a tight, unambiguous scope and acceptance criteria before any code is touched.',
    workerArchitect:
      'Maps affected files, minimal diff boundaries, and test strategy without generating implementation bloat.',
    workerBuilder:
      'Implements strictly what the plan specifies. Forbidden from adding unused dependencies or speculative abstractions.',
    workerVerifier:
      'Runs tests, checks runtime behavior, and attaches concrete execution proof to the Factory Report.',
    inspectorsHeading: 'Read-Only Gates & Security',
    inspSlop:
      'Read-only gate that halts the line on dead code, unused imports/deps, oversized diffs, or unverified claims.',
    inspSec:
      'Enforces REVIEW.md risk tiers (low / medium / high) and flags raw shell concatenation or leaked secrets.',
    inspCanary:
      'Enabled by default in factory.policy.yaml for typed action plans and ZDR leak detection (toggleable with --no-security).',
    harnessTitle: 'Native for Antigravity, Portable Everywhere',
    harnessSub:
      "One declarative core compiled into native agent formats. Keep your team's workflow consistent across IDEs and CLI harnesses.",
    thHarness: 'Harness',
    thFlag: 'CLI Flag',
    thArtifacts: 'Generated Artifacts',
    thSupport: 'Role',
    rolePrimary: 'Primary',
    roleSupported: 'Supported',
    qsTitle: 'Quickstart in Any Repository',
    qsSub:
      'Pick your target harness and policy options to get the exact npx command and resulting factory.policy.yaml.',
    lblHarness: 'Target harness',
    lblOptions: 'CLI options',
    optSecurity: 'Include ShellPlan & Canary security module (default)',
    optForce: 'Overwrite existing files (--force)',
    btnCopyCmd: 'Copy command',
    validateHint: 'Then verify Jidoka gates:',
    yamlGenerated: 'Generated policy',
    footerTagline: 'Open-source, non-commercial software factory kit (MIT)',
    metaWorker: 'Worker / Gate',
    metaContext: 'Context Boundary',
    metaStop: 'Stop-the-Line Condition',
  },
  fr: {
    skipLink: 'Aller au contenu principal',
    navBuildLine: 'Build Line',
    navArchitecture: 'Architecture',
    navHarnesses: 'Harnais',
    navQuickstart: 'Démarrage',
    heroTitle: "Construisez une usine logicielle sans AI Slop.",
    heroLead:
      'Kit open-source sans dépendance pour Google Antigravity (agy), Claude Code, Codex et Cursor. Workers isolés, pipeline déterministe et portes Jidoka en lecture seule.',
    ctaStart: 'Configurer le CLI',
    ctaDocs: 'Lire la documentation',
    factZeroDep: 'Zéro dépendance npm (Node.js ≥ 18)',
    factReadOnly: 'Inspecteurs Jidoka strictement read-only',
    factNonComm: 'Open-source & non commercial',
    btnCopyShort: 'Copier',
    btnCopied: 'Copié',
    lineTitle: 'Pipeline Build Line en 5 étapes',
    lineSub:
      'Chaque exécution de /factory-build suit cinq étapes déterministes. Cliquez sur une étape pour voir son worker, son périmètre et sa condition d’arrêt.',
    archTitle: 'Workers isolés & Portes Jidoka read-only',
    archSub:
      'La séparation des rôles évite le bloat et les régressions silencieuses : les workers codent dans des contextes bornés, les inspecteurs auditent et arrêtent la ligne.',
    workersHeading: '4 Workers isolés',
    workerIntake:
      'Transforme la demande brute en périmètre clair et critères d’acceptation précis avant de toucher au code.',
    workerArchitect:
      'Cartographie les fichiers impactés, les diffs minimaux et la stratégie de test sans générer de sur-ingénierie.',
    workerBuilder:
      'Implémente strictement le plan validé. Interdiction d’ajouter des dépendances inutiles ou des abstractions spéculatives.',
    workerVerifier:
      'Exécute les tests, vérifie le comportement réel et joint la preuve d’exécution au Factory Report.',
    inspectorsHeading: 'Portes Read-Only & Sécurité',
    inspSlop:
      'Porte en lecture seule qui arrête la ligne en cas de code mort, imports inutilisés, diffs excessifs ou preuves manquantes.',
    inspSec:
      'Applique les niveaux de risque REVIEW.md (low / medium / high) et bloque les concaténations shell ou fuites de secrets.',
    inspCanary:
      'Activé par défaut dans factory.policy.yaml pour les plans typés et la détection ZDR (désactivable via --no-security).',
    harnessTitle: 'Natif pour Antigravity, portable partout',
    harnessSub:
      'Un cœur déclaratif compilé vers les formats natifs de chaque agent pour garder un workflow cohérent.',
    thHarness: 'Harnais',
    thFlag: 'Option CLI',
    thArtifacts: 'Fichiers générés',
    thSupport: 'Statut',
    rolePrimary: 'Principal',
    roleSupported: 'Supporté',
    qsTitle: 'Démarrage rapide dans tout dépôt',
    qsSub:
      'Choisissez votre harnais et vos options pour obtenir la commande npx exacte et le fichier factory.policy.yaml associé.',
    lblHarness: 'Harnais cible',
    lblOptions: 'Options CLI',
    optSecurity: 'Inclure le module sécurité ShellPlan & Canary (défaut)',
    optForce: 'Écraser les fichiers existants (--force)',
    btnCopyCmd: 'Copier la commande',
    validateHint: 'Puis validez les portes Jidoka :',
    yamlGenerated: 'Policy générée',
    footerTagline: 'Kit d’usine logicielle open-source et non commercial (MIT)',
    metaWorker: 'Worker / Porte',
    metaContext: 'Périmètre de contexte',
    metaStop: 'Condition d’arrêt Jidoka',
  },
};

const STAGES = {
  brief: {
    en: {
      title: '01 · Brief: Scope before code',
      desc: 'The intake worker distills the request into concrete requirements, explicit non-goals, and verifiable acceptance checks.',
      worker: 'intake (core/workers/intake.md)',
      context: 'Isolated window · Read-only repo scan',
      stop: 'Ambiguous requirements or missing acceptance criteria.',
    },
    fr: {
      title: '01 · Brief : Cadrer avant de coder',
      desc: 'Le worker intake transforme la demande en spécification courte, hors-périmètre explicite et critères de validation vérifiables.',
      worker: 'intake (core/workers/intake.md)',
      context: 'Fenêtre isolée · Lecture seule du repo',
      stop: 'Besoin ambigu ou critères d’acceptation absents.',
    },
  },
  plan: {
    en: {
      title: '02 · Plan: Minimal diff blueprint',
      desc: 'The architect maps exact file targets, dependencies, and test cases so the builder never improvises structure.',
      worker: 'architect (core/workers/architect.md)',
      context: 'Isolated window · Architecture & REVIEW.md tiers',
      stop: 'Scope creep, unnecessary new dependencies, or unmapped risk.',
    },
    fr: {
      title: '02 · Plan : Plan de diff minimal',
      desc: 'L’architecte liste les fichiers cibles, les dépendances et les tests attendus pour éviter toute improvisation.',
      worker: 'architect (core/workers/architect.md)',
      context: 'Fenêtre isolée · Architecture & niveaux REVIEW.md',
      stop: 'Dérive de périmètre, dépendance superflue ou risque non évalué.',
    },
  },
  code: {
    en: {
      title: '03 · Code: Scoped implementation',
      desc: 'The builder executes the approved plan with minimal diffs, preserving existing comments and avoiding dead code.',
      worker: 'builder (core/workers/builder.md)',
      context: 'Isolated window · Write access scoped to plan',
      stop: 'Touch outside planned files, dead code, or raw shell execution.',
    },
    fr: {
      title: '03 · Code : Implémentation bornée',
      desc: 'Le builder applique le plan approuvé avec des diffs minimaux, sans code mort ni refactorisation hors sujet.',
      worker: 'builder (core/workers/builder.md)',
      context: 'Fenêtre isolée · Écriture bornée au plan',
      stop: 'Modification hors plan, code mort ou exécution shell brute.',
    },
  },
  test: {
    en: {
      title: '04 · Test: Execution proof required',
      desc: 'The verifier runs the test suite and runtime checks, recording actual command outputs before any ship claim.',
      worker: 'verifier (core/workers/verifier.md)',
      context: 'Isolated window · Test runner & runtime checks',
      stop: 'Skipped assertions, failing tests, or unverified pass claims.',
    },
    fr: {
      title: '04 · Test : Preuve d’exécution exigée',
      desc: 'Le verifier lance la suite de tests et les contrôles runtime, puis consigne les sorties réelles.',
      worker: 'verifier (core/workers/verifier.md)',
      context: 'Fenêtre isolée · Exécution des tests et runtime',
      stop: 'Assertions ignorées, tests en échec ou validation non prouvée.',
    },
  },
  deploy: {
    en: {
      title: '05 · Deploy: Read-only Jidoka sign-off',
      desc: 'Slop Guard and Security Guard audit the diff and execution proof. Only a clean pass produces the final Factory Report.',
      worker: 'jidoka-slop-guard + jidoka-security-guard',
      context: 'Strictly Read-Only · Cannot mutate code',
      stop: 'Any policy violation, secret exposure, or missing proof halts release.',
    },
    fr: {
      title: '05 · Deploy : Validation Jidoka read-only',
      desc: 'Slop Guard et Security Guard auditent le diff et les preuves. Seul un passage propre génère le Factory Report final.',
      worker: 'jidoka-slop-guard + jidoka-security-guard',
      context: 'Lecture seule stricte · Aucune mutation possible',
      stop: 'Toute violation de policy, fuite de secret ou preuve absente bloque.',
    },
  },
};

let currentLang = 'en';
let currentStage = 'brief';
let currentHarness = 'agy';

function applyI18n(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  const dict = I18N[lang];
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) el.textContent = dict[key];
  });
  document.querySelectorAll('.lang-btn').forEach((btn) => {
    const active = btn.dataset.lang === lang;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', String(active));
  });
  renderStageDetail();
}

function renderStageDetail() {
  const container = document.getElementById('stage-detail');
  const data = STAGES[currentStage][currentLang];
  const dict = I18N[currentLang];

  container.innerHTML = `
    <div>
      <h3>${data.title}</h3>
      <p>${data.desc}</p>
    </div>
    <div class="stage-meta">
      <div class="meta-item">
        <span class="meta-label">${dict.metaWorker}</span>
        <span class="meta-value">${data.worker}</span>
      </div>
      <div class="meta-item">
        <span class="meta-label">${dict.metaContext}</span>
        <span class="meta-value">${data.context}</span>
      </div>
      <div class="meta-item">
        <span class="meta-label">${dict.metaStop}</span>
        <span class="meta-value">${data.stop}</span>
      </div>
    </div>
  `;
}

function updateQuickstart() {
  const security = document.getElementById('opt-security').checked;
  const force = document.getElementById('opt-force').checked;

  const parts = ['npx github:karimgamin2000-beep/agy-factory init', `--harness ${currentHarness}`];
  if (!security) parts.push('--no-security');
  if (force) parts.push('--force');

  const cmd = parts.join(' ');
  document.getElementById('cli-output').textContent = cmd;

  const harnesses =
    currentHarness === 'all' ? ['agy', 'claude', 'codex', 'cursor'] : [currentHarness];
  const primary = harnesses.includes('agy') ? 'agy' : harnesses[0];

  const yaml = `version: 1
mantra: "Build a software factory that doesn't produce AI Slop"
primary_harness: ${primary}
supported_harnesses:
${harnesses.map((h) => `  - ${h}`).join('\n')}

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
    enabled: ${security ? 'true' : 'false'}`;

  document.querySelector('#yaml-output code').textContent = yaml;
}

async function copyText(text, btn, labelSelector) {
  try {
    await navigator.clipboard.writeText(text);
    const target = labelSelector ? btn.querySelector(labelSelector) : btn;
    const prev = target.textContent;
    target.textContent = I18N[currentLang].btnCopied;
    setTimeout(() => {
      target.textContent = prev;
    }, 1500);
  } catch {
    // Clipboard unavailable in restricted contexts
  }
}

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => applyI18n(btn.dataset.lang));
  });

  document.querySelectorAll('.stage-step').forEach((btn) => {
    btn.addEventListener('click', () => {
      currentStage = btn.dataset.stage;
      document.querySelectorAll('.stage-step').forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });
      renderStageDetail();
    });
  });

  document.querySelectorAll('#harness-chips .chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      currentHarness = chip.dataset.val;
      document.querySelectorAll('#harness-chips .chip').forEach((c) => {
        c.classList.toggle('active', c === chip);
      });
      updateQuickstart();
    });
  });

  document.getElementById('opt-security').addEventListener('change', updateQuickstart);
  document.getElementById('opt-force').addEventListener('change', updateQuickstart);

  const heroCopyBtn = document.getElementById('hero-copy-btn');
  heroCopyBtn.addEventListener('click', () => {
    copyText(heroCopyBtn.dataset.copy, heroCopyBtn, 'span');
  });

  const cliCopyBtn = document.getElementById('cli-copy-btn');
  cliCopyBtn.addEventListener('click', () => {
    const cmd = document.getElementById('cli-output').textContent;
    copyText(cmd, cliCopyBtn, 'span');
  });

  applyI18n('en');
  updateQuickstart();
});

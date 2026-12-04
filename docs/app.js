const I18N = {
  en: {
    skipLink: 'Skip to main content',
    navBuildLine: 'Build Line',
    navArchitecture: 'Architecture',
    navCommunity: 'Community',
    navDocs: 'Docs',
    heroTitle: 'Software Factory, <span class="hero-italic">Without AI Slop</span>',
    heroLead:
      'Open-source, zero-dependency kit that installs directly into any AI coding agent.',
    ctaStart: 'Get Started',
    ctaGithub: 'View on GitHub',
    qsTitle: 'Quick Start',
    qsDocsLink: 'Read the full docs',
    qsTabInstall: 'Install',
    qsTabValidate: 'Validate',
    qsTabBuild: 'Build',
    btnCopyShort: 'Copy',
    btnCopied: 'Copied',
    lineTitle: '5-Stage Build Line',
    lineSub:
      'Every /factory-build run moves sequentially through five isolated stages with a read-only Jidoka gate at the end.',
    stageBrief: 'brief',
    stagePlan: 'plan',
    stageCode: 'code',
    stageTest: 'test',
    stageDeploy: 'deploy',
    archTitle: 'Workers & Read-Only Gates',
    archSub:
      'Workers operate in isolated context windows. Inspectors stay strictly read-only and stop the line on bloat or missing proof.',
    workerIntake: 'Turns raw intent into tight scope and acceptance criteria.',
    workerArchitect: 'Writes .factory-plan.md (criteria, T1.. tests, risks) without writing code.',
    workerBuilder: 'Implements .factory-plan.md with minimal code and loops up to 5 times until green.',
    workerVerifier: 'Re-runs tests/lint/build, captures proof, and prepares the emoji-free PR.',
    inspSlop: 'Read-only gate halting on emojis, dead code, factory edits, or missing proof.',
    inspSec: 'Read-only gate enforcing REVIEW.md risk tiers, input hygiene, and ShellPlan/Canary.',
    commTitle: 'Open source & License',
    commSub:
      'AGY-FACTORY is open source and built in the open. Star the repository, explore the docs, or inspect the MIT license.',
    cardGhTitle: 'Star on GitHub',
    cardGhDesc: 'Follow development, inspect workers, and contribute',
    cardDocsTitle: 'Read the Docs',
    cardDocsDesc: 'CLI quickstart, harness setup, and Jidoka gates',
    cardLicenseTitle: 'MIT License',
    cardLicenseDesc: 'Open-source — free to use, modify, and distribute',
    footerLicense: 'License (MIT)',
    metaWorker: 'Worker / Gate',
    metaContext: 'Context Boundary',
    metaStop: 'Stop-the-Line Condition',
  },
  fr: {
    skipLink: 'Aller au contenu principal',
    navBuildLine: 'Chaîne de build',
    navArchitecture: 'Architecture',
    navCommunity: 'Communauté',
    navDocs: 'Documentation',
    heroTitle: 'Usine Logicielle, <span class="hero-italic">Sans Dérive IA</span>',
    heroLead:
      'Kit open source sans dépendance qui s’installe directement dans n’importe quel agent de code IA.',
    ctaStart: 'Démarrer',
    ctaGithub: 'Voir sur GitHub',
    qsTitle: 'Démarrage rapide',
    qsDocsLink: 'Lire la documentation',
    qsTabInstall: 'Installer',
    qsTabValidate: 'Valider',
    qsTabBuild: 'Construire',
    btnCopyShort: 'Copier',
    btnCopied: 'Copié',
    lineTitle: 'Chaîne de production en 5 étapes',
    lineSub:
      'Chaque exécution de /factory-build suit cinq étapes isolées, avec un contrôle Jidoka en lecture seule à la fin.',
    stageBrief: 'cadrage',
    stagePlan: 'plan',
    stageCode: 'code',
    stageTest: 'tests',
    stageDeploy: 'livraison',
    archTitle: 'Agents & Contrôles en lecture seule',
    archSub:
      'Les agents travaillent dans des contextes isolés. Les inspecteurs restent strictement en lecture seule et bloquent la chaîne en cas de code superflu.',
    workerIntake: 'Transforme la demande brute en périmètre clair et critères de validation.',
    workerArchitect: 'Rédige .factory-plan.md (critères, tests T1.., risques) sans écrire de code.',
    workerBuilder: 'Implémente .factory-plan.md au plus court et boucle jusqu’à 5 fois jusqu’au vert.',
    workerVerifier: 'Relance tests/lint/build, capture les preuves et prépare la PR sans emoji.',
    inspSlop: 'Contrôle en lecture seule bloquant emojis, code mort, touche à l’usine ou preuve absente.',
    inspSec: 'Contrôle en lecture seule appliquant REVIEW.md, validation des entrées et ShellPlan/Canary.',
    commTitle: 'Open source & Licence',
    commSub:
      'AGY-FACTORY est open source et développé en toute transparence. Soutenez le dépôt, lisez la documentation ou consultez la licence MIT.',
    cardGhTitle: 'Soutenir sur GitHub',
    cardGhDesc: 'Suivre le développement, explorer les agents et contribuer',
    cardDocsTitle: 'Lire la documentation',
    cardDocsDesc: 'Démarrage rapide CLI, configuration et contrôles Jidoka',
    cardLicenseTitle: 'Licence MIT',
    cardLicenseDesc: 'Open source — libre d’utilisation, de modification et de distribution',
    footerLicense: 'Licence (MIT)',
    metaWorker: 'Agent / Contrôle',
    metaContext: 'Périmètre de contexte',
    metaStop: 'Condition d’arrêt Jidoka',
  },
};

const QUICKSTART_STEPS = {
  init: {
    cmd: 'npx github:karimgamin2000-beep/agy-factory init --harness agent',
    desc: {
      en: 'Installs isolated workers, read-only Jidoka gates, and skills for <code>agy</code>, <code>claude</code>, <code>codex</code>, and <code>cursor</code>.',
      fr: 'Installe les agents isolés, les contrôles Jidoka en lecture seule et les compétences pour <code>agy</code>, <code>claude</code>, <code>codex</code> et <code>cursor</code>.',
    },
    code: `<span class="t-prompt">$</span> npx github:karimgamin2000-beep/agy-factory init --harness agent

<span class="t-muted">agy-factory initialized for: agy, claude, codex, cursor</span>
<span class="t-muted">Written:</span>
  <span class="t-add">+</span> AGENTS.md · CLAUDE.md · REVIEW.md · factory.policy.yaml
  <span class="t-add">+</span> .agents/skills/{factory-build,factory-retro}/SKILL.md
  <span class="t-add">+</span> .agents/workers/{intake,architect,builder,verifier}.md
  <span class="t-add">+</span> .agents/skills/{jidoka-slop-guard,jidoka-security-guard}/SKILL.md`,
  },
  validate: {
    cmd: 'npx github:karimgamin2000-beep/agy-factory validate',
    desc: {
      en: 'Checks read-only Jidoka boundaries, <code>REVIEW.md</code> risk tiers, and <code>ShellPlan</code> / <code>Canary</code> guardrails.',
      fr: 'Vérifie les limites en lecture seule Jidoka, les niveaux de risque <code>REVIEW.md</code> et les garde-fous <code>ShellPlan</code> / <code>Canary</code>.',
    },
    code: `<span class="t-prompt">$</span> npx github:karimgamin2000-beep/agy-factory validate

<span class="t-muted">Checking Jidoka read-only boundaries ...</span> <span class="t-ok">OK</span>
<span class="t-muted">Checking ShellPlan/Canary guardrails ...</span> <span class="t-ok">ENABLED</span>

<span class="t-ok">Validation PASSED (10 markdown files checked).</span>`,
  },
  build: {
    cmd: '/factory-build "Add rate limiting to /api/auth"',
    desc: {
      en: 'Runs the full 5-stage <code>/factory-build</code> pipeline from scoped brief to verified, slop-free delivery.',
      fr: 'Exécute le cycle complet <code>/factory-build</code> en 5 étapes, du cahier des charges jusqu’à la livraison vérifiée.',
    },
    code: `<span class="t-prompt">&gt;</span> /factory-build "Add rate limiting to /api/auth"

<span class="t-muted">[branch]</span>      feat/factory-rate-limiting (from main)
<span class="t-muted">[01 brief]</span>    intake    <span class="t-ok">PASS</span> · scope &amp; AC locked
<span class="t-muted">[02 plan]</span>     architect <span class="t-ok">PASS</span> · .factory-plan.md (T1..T3)
<span class="t-muted">[03 code]</span>     builder   <span class="t-ok">PASS</span> · +38 / -4 lines (1/5 loops)
<span class="t-muted">[04 test]</span>     verifier  <span class="t-ok">PASS</span> · tests, lint &amp; build green
<span class="t-muted">[05 deliver]</span>  jidoka    <span class="t-ok">PASS</span> · PR opened (ready for human merge)`,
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
      title: '01 · Cadrage : Définir avant de coder',
      desc: 'L’agent intake transforme la demande en spécification courte, hors-périmètre explicite et critères de validation vérifiables.',
      worker: 'intake (core/workers/intake.md)',
      context: 'Fenêtre isolée · Lecture seule du dépôt',
      stop: 'Besoin ambigu ou critères de validation absents.',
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
      title: '02 · Plan : Plan de modifications minimal',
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
      title: '03 · Code : Implémentation ciblée',
      desc: 'Le builder applique le plan approuvé avec des modifications minimales, sans code mort ni refactorisation hors sujet.',
      worker: 'builder (core/workers/builder.md)',
      context: 'Fenêtre isolée · Écriture limitée au plan',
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
      title: '04 · Tests : Preuve d’exécution exigée',
      desc: 'Le verifier lance la suite de tests et les contrôles à l’exécution, puis consigne les sorties réelles.',
      worker: 'verifier (core/workers/verifier.md)',
      context: 'Fenêtre isolée · Exécution des tests et vérifications',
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
      title: '05 · Livraison : Validation Jidoka en lecture seule',
      desc: 'Slop Guard et Security Guard auditent les modifications et les preuves. Seul un passage propre génère le rapport final.',
      worker: 'jidoka-slop-guard + jidoka-security-guard',
      context: 'Lecture seule stricte · Aucune modification possible',
      stop: 'Toute violation de règle, fuite de secret ou preuve absente bloque la livraison.',
    },
  },
};

let currentLang = 'en';
let currentStage = 'brief';
let currentTerm = 'init';

function applyI18n(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  const dict = I18N[lang];
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (!dict[key]) return;
    if (key === 'heroTitle') {
      el.innerHTML = dict[key];
    } else if (el.querySelector('span')) {
      el.querySelector('span').textContent = dict[key];
    } else {
      el.textContent = dict[key];
    }
  });
  document.querySelectorAll('.lang-btn').forEach((btn) => {
    const active = btn.dataset.lang === lang;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', String(active));
  });
  renderQuickStart();
  if (document.getElementById('stage-detail')) {
    renderStageDetail();
  }
}

function renderQuickStart() {
  const step = QUICKSTART_STEPS[currentTerm];
  if (!step) return;
  const codeEl = document.querySelector('#hero-terminal-body code');
  if (codeEl) codeEl.innerHTML = step.code;
  const descEl = document.querySelector('#qs-step-desc p');
  if (descEl) descEl.innerHTML = step.desc[currentLang];
  const copyBtn = document.getElementById('hero-copy-btn');
  if (copyBtn) copyBtn.dataset.copy = step.cmd;
}

function renderStageDetail() {
  const container = document.getElementById('stage-detail');
  if (!container) return;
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

async function copyText(text, btn, labelSelector) {
  try {
    await navigator.clipboard.writeText(text);
    const target = labelSelector ? btn.querySelector(labelSelector) : btn;
    if (!target) return;
    const prev = target.textContent;
    target.textContent = I18N[currentLang].btnCopied;
    setTimeout(() => {
      target.textContent = prev;
    }, 1500);
  } catch {
    // Clipboard unavailable
  }
}

function setupScrollReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }
  els.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top > window.innerHeight * 0.92) {
      el.classList.add('is-hidden');
    }
  });
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.remove('is-hidden');
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 }
  );
  els.forEach((el) => io.observe(el));
}

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => applyI18n(btn.dataset.lang));
  });

  document.querySelectorAll('.term-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      currentTerm = tab.dataset.term;
      document.querySelectorAll('.term-tab').forEach((t) => {
        const active = t === tab;
        t.classList.toggle('active', active);
        t.setAttribute('aria-selected', String(active));
      });
      renderQuickStart();
    });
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

  const heroCopyBtn = document.getElementById('hero-copy-btn');
  if (heroCopyBtn) {
    heroCopyBtn.addEventListener('click', () => {
      copyText(heroCopyBtn.dataset.copy, heroCopyBtn, 'span');
    });
  }

  document.querySelectorAll('.docs-copy-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      copyText(btn.dataset.copy, btn, 'span');
    });
  });

  applyI18n('en');
  setupScrollReveal();
});

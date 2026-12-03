const I18N = {
  en: {
    skipLink: 'Skip to main content',
    navBuildLine: 'Build Line',
    navArchitecture: 'Architecture',
    navDocs: 'Docs',
    heroTitle: 'SOFTWARE FACTORY\nWITHOUT AI SLOP.',
    heroLead:
      'Open-source, zero-dependency kit that installs directly into any AI coding agent.',
    ctaStart: 'INSTALL NOW',
    ctaDocs: 'READ DOCS',
    btnCopyShort: 'Copy',
    btnCopied: 'Copied',
    lineTitle: '5-Stage Build Line',
    lineSub:
      'Every /factory-build run moves sequentially through five isolated stages with a read-only Jidoka gate at the end.',
    archTitle: 'Workers & Read-Only Gates',
    archSub:
      'Workers operate in isolated context windows. Inspectors stay strictly read-only and stop the line on bloat or missing proof.',
    workerIntake: 'Turns raw intent into tight scope and acceptance criteria.',
    workerArchitect: 'Maps minimal diff boundaries and test strategy before coding.',
    workerBuilder: 'Implements strictly what is planned. Zero unused deps or dead code.',
    workerVerifier: 'Runs tests and attaches real execution proof to the report.',
    inspSlop: 'Read-only gate halting the line on bloat, dead code, or unverified claims.',
    inspSec: 'Read-only gate enforcing REVIEW.md risk tiers and ShellPlan/Canary rules.',
    ctaBannerTitle: 'Ready to build without AI Slop?',
    ctaBannerBtn: 'START BUILDING',
    footerTagline: 'Open-source, non-commercial (MIT)',
    metaWorker: 'Worker / Gate',
    metaContext: 'Context Boundary',
    metaStop: 'Stop-the-Line Condition',
  },
  fr: {
    skipLink: 'Aller au contenu principal',
    navBuildLine: 'Build Line',
    navArchitecture: 'Architecture',
    navDocs: 'Docs',
    heroTitle: 'USINE LOGICIELLE IA\nSANS AI SLOP.',
    heroLead:
      'Kit open-source sans dépendance qui s’installe directement dans n’importe quel agent de code.',
    ctaStart: 'INSTALLER',
    ctaDocs: 'LIRE LA DOC',
    btnCopyShort: 'Copier',
    btnCopied: 'Copié',
    lineTitle: 'Pipeline Build Line en 5 étapes',
    lineSub:
      'Chaque exécution de /factory-build suit cinq étapes isolées avec une porte Jidoka en lecture seule à la fin.',
    archTitle: 'Workers & Portes Read-Only',
    archSub:
      'Les workers travaillent dans des contextes isolés. Les inspecteurs restent en lecture seule et arrêtent la ligne en cas de bloat.',
    workerIntake: 'Transforme la demande en périmètre clair et critères d’acceptation.',
    workerArchitect: 'Cartographie les diffs minimaux et les tests avant de coder.',
    workerBuilder: 'Implémente strictement le plan. Zéro dépendance inutile ni code mort.',
    workerVerifier: 'Exécute les tests et joint la preuve réelle au rapport.',
    inspSlop: 'Porte read-only qui stoppe la ligne sur bloat, code mort ou preuve absente.',
    inspSec: 'Porte read-only appliquant REVIEW.md et les règles ShellPlan/Canary.',
    ctaBannerTitle: 'Prêt à construire sans AI Slop ?',
    ctaBannerBtn: 'COMMENCER',
    footerTagline: 'Open-source, non commercial (MIT)',
    metaWorker: 'Worker / Porte',
    metaContext: 'Périmètre de contexte',
    metaStop: 'Condition d’arrêt Jidoka',
  },
};

const TERMINAL_VIEWS = {
  init: `<span class="t-prompt">$</span> npx github:karimgamin2000-beep/agy-factory init --harness agent

<span class="t-muted">agy-factory initialized for: agy, claude, codex, cursor</span>
<span class="t-muted">Written:</span>
  <span class="t-add">+</span> AGENTS.md
  <span class="t-add">+</span> REVIEW.md
  <span class="t-add">+</span> .agents/skills/factory-build/SKILL.md
  <span class="t-add">+</span> .agents/skills/{intake,architect,builder,verifier}/SKILL.md
  <span class="t-add">+</span> .agents/skills/{jidoka-slop-guard,jidoka-security-guard}/SKILL.md`,
  validate: `<span class="t-prompt">$</span> npx github:karimgamin2000-beep/agy-factory validate

<span class="t-muted">Checking Jidoka read-only boundaries ...</span> <span class="t-ok">OK</span>
<span class="t-muted">Checking ShellPlan/Canary guardrails ...</span> <span class="t-ok">ENABLED</span>

<span class="t-ok">Validation PASSED (10 markdown files checked).</span>`,
  build: `<span class="t-prompt">&gt;</span> /factory-build "Add rate limiting to /api/auth"

<span class="t-muted">[01 brief]</span>     intake    <span class="t-ok">PASS</span> · scope &amp; criteria locked
<span class="t-muted">[02 plan]</span>      architect <span class="t-ok">PASS</span> · 2 files, 0 new deps
<span class="t-muted">[03 code]</span>      builder   <span class="t-ok">PASS</span> · +38 / -4 lines
<span class="t-muted">[04 test]</span>      verifier  <span class="t-ok">PASS</span> · 12/12 tests green
<span class="t-muted">[05 deploy]</span>    jidoka    <span class="t-ok">PASS</span> · slop=0, security=low-risk`,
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
let currentTerm = 'init';

function applyI18n(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  const dict = I18N[lang];
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (!dict[key]) return;
    if (key === 'heroTitle') {
      el.innerHTML = dict[key].replace('\n', '<br />');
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
  if (document.getElementById('stage-detail')) {
    renderStageDetail();
  }
}

function renderTerminal() {
  const el = document.querySelector('#hero-terminal-body code');
  if (!el) return;
  el.innerHTML = TERMINAL_VIEWS[currentTerm];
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
      renderTerminal();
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

  const heroCtaCopy = document.getElementById('hero-cta-copy');
  if (heroCtaCopy) {
    heroCtaCopy.addEventListener('click', () => {
      copyText(heroCtaCopy.dataset.copy, heroCtaCopy);
    });
  }

  renderTerminal();
  applyI18n('en');
  setupScrollReveal();
});

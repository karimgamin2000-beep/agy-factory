const I18N = {
  en: {
    skipLink: 'Skip to main content',
    navBuildLine: 'Build Line',
    navArchitecture: 'Architecture',
    navPartner: 'Partner',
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
    agentsEyebrow: 'Works with the AI agents you already use',
    agentsMetaDefault:
      'Native adapters for <code>agy</code>, <code>claude</code>, <code>codex</code>, and <code>grok-build</code> — plus any agent reading <code>AGENTS.md</code> &amp; <code>.agents/skills/</code>.',
    agentsModeNative: 'Native adapter',
    agentsModeStandard: 'Open standard',
    agentsInstallPrefix: 'installs into',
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
    partnerEyebrow: 'Featured Partner',
    partnerTitle: 'Ecosystem Partner',
    partnerSub: 'AGY-FACTORY skills are packaged for seamless distribution on Agensi.io.',
    partnerTag: 'AI Agent Skills Marketplace',
    partnerStats:
      '30,000+ users and 175,000+ monthly visitors discovering agent skills across 20+ coding agents.',
    partnerCta: 'Explore Agensi.io',
    partnerQuote:
      '"Saw agy-factory, your harness-agnostic software factory built to avoid AI slop. Software engineers search Agensi for exactly that. We run Agensi.io, a marketplace for AI agent skills, and we like the harness you built."',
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
    docsTocTitle: 'Documentation',
    docsTocInstall: 'Installation & CLI',
    docsTocCommands: 'Commands & Pipeline',
    docsTocRules: 'Immutable Rules',
    docsTocJidoka: 'Jidoka & Security',
    docsTocRepo: 'Repository',
    docsEyebrow: 'Documentation',
    docsTitle: 'AGY-FACTORY Guide',
    docsLead:
      'Open-source software factory optimized for <strong>AI coding agents</strong> — especially <strong>Antigravity</strong> (<code>agy</code>), plus <strong>Claude Code</strong>, <strong>Codex</strong>, and <strong>Grok Build</strong>. One request produces a verified Pull Request ready for human merge.',
    docsInstallTitle: 'Installation & CLI',
    docsInstallDesc:
      'Requires Node.js &ge; 18 (zero external dependencies) and <code>gh</code> CLI for Pull Request delivery.',
    docsTermInstall: 'terminal — install',
    docsCmdTitle: 'Commands & Pipeline',
    docsCmdBuild:
      'Creates <code>feat/factory-&lt;slug&gt;</code>, writes <code>.factory-plan.md</code>, implements &amp; tests (up to 5 loops), runs read-only Jidoka gates, and opens a PR without auto-merging.',
    docsCmdRetro:
      'Audits the last N Pull Requests and commits via <code>gh</code>, diagnoses recurring bottlenecks, and proposes minimal diffs to factory files (never relaxing Immutable Rules).',
    docsPipelineLabel: 'pipeline flow',
    docsPipelineFlow:
      'Request -> intake -> architect -> builder -> verifier + Jidoka -> Pull Request -> Human merge\n          (brief)   (.factory-   (code +    (tests, lint,        (never auto-\n                     plan.md)     tests)     read-only audit)     merged)',
    docsRulesTitle: 'Immutable Rules',
    docsRule1Title: 'Zero Emojis & Minimal Code',
    docsRule1Desc:
      'No emojis in code, comments, commits, PRs, or docs. Indicative limits: &le; 30 lines/function, &le; 200 lines/file. Explain <em>why</em>, never <em>what</em>.',
    docsRule2Title: 'Factory vs Product Boundary',
    docsRule2Desc:
      'During <code>/factory-build</code>, agents never modify factory files (<code>AGENTS.md</code>, <code>CLAUDE.md</code>, <code>REVIEW.md</code>, <code>factory.policy.yaml</code>, <code>.agents/</code>, <code>.claude/</code>).',
    docsJidokaTitle: 'Jidoka & Security',
    docsTblGate: 'Gate / Control',
    docsTblMode: 'Mode',
    docsTblEnforces: 'What It Enforces',
    docsModeReadOnly: 'read-only',
    docsSlopDesc:
      'Plan alignment, zero emojis, zero dead code or unused deps, real execution proof (max 2 return cycles).',
    docsSecDesc:
      '<code>REVIEW.md</code> risk tiers (Low / Medium / High), zero hardcoded secrets, input validation, and <code>ShellPlan</code> / <code>Canary</code> rules.',
    docsCopyValidate: 'Copy validate',
    docsRepoTitle: 'Repository',
    docsCardGhTitle: 'GitHub Repository',
    docsCardGhDesc: 'Source code, workers, inspectors, and releases',
    docsCardReadmeDesc: 'Concise one-screen overview and quickstart',
    docsCardReviewDesc: 'Risk-tiered review guardrails (Low / Medium / High)',
  },
  fr: {
    skipLink: 'Aller au contenu principal',
    navBuildLine: 'Chaîne de build',
    navArchitecture: 'Architecture',
    navPartner: 'Partenaire',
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
    agentsEyebrow: 'Compatible avec les agents IA que vous utilisez déjà',
    agentsMetaDefault:
      'Adaptateurs natifs pour <code>agy</code>, <code>claude</code>, <code>codex</code> et <code>grok-build</code> — plus tout agent lisant <code>AGENTS.md</code> et <code>.agents/skills/</code>.',
    agentsModeNative: 'Adaptateur natif',
    agentsModeStandard: 'Standard ouvert',
    agentsInstallPrefix: 'installé dans',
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
    partnerEyebrow: 'Partenaire',
    partnerTitle: 'Partenaire écosystème',
    partnerSub: 'Les skills AGY-FACTORY sont prêts à être distribués directement sur Agensi.io.',
    partnerTag: 'Marketplace de skills pour agents IA',
    partnerStats:
      'Plus de 30 000 utilisateurs et 175 000 visiteurs mensuels sur 20+ agents de code.',
    partnerCta: 'Découvrir Agensi.io',
    partnerQuote:
      '« Vu agy-factory, votre usine logicielle agnostique conçue pour éviter l’AI slop. Les ingénieurs logiciels cherchent exactement cela sur Agensi. Nous gérons Agensi.io, une marketplace de skills pour agents IA, et nous aimons le harness que vous avez conçu. »',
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
    docsTocTitle: 'Documentation',
    docsTocInstall: 'Installation & CLI',
    docsTocCommands: 'Commandes & Chaîne',
    docsTocRules: 'Règles immuables',
    docsTocJidoka: 'Contrôles & Sécurité',
    docsTocRepo: 'Dépôt GitHub',
    docsEyebrow: 'Documentation',
    docsTitle: 'Guide AGY-FACTORY',
    docsLead:
      'Usine logicielle libre optimisée pour les <strong>agents de code IA</strong> — en particulier <strong>Antigravity</strong> (<code>agy</code>), ainsi que <strong>Claude Code</strong>, <strong>Codex</strong> et <strong>Grok Build</strong>. Une simple demande produit une demande de fusion vérifiée, prête pour votre validation.',
    docsInstallTitle: 'Installation & CLI',
    docsInstallDesc:
      'Nécessite Node.js &ge; 18 (zéro dépendance externe) et l’outil <code>gh</code> pour la création des demandes de fusion.',
    docsTermInstall: 'terminal — installation',
    docsCmdTitle: 'Commandes & Chaîne de production',
    docsCmdBuild:
      'Crée la branche <code>feat/factory-&lt;nom&gt;</code>, rédige <code>.factory-plan.md</code>, code et teste (5 essais max), passe les contrôles en lecture seule puis ouvre une demande de fusion sans jamais fusionner automatiquement.',
    docsCmdRetro:
      'Analyse les N dernières demandes de fusion et validations via <code>gh</code>, identifie les blocages récurrents et propose des ajustements ciblés de l’usine sans jamais assouplir les règles immuables.',
    docsPipelineLabel: 'flux de production',
    docsPipelineFlow:
      'Demande -> cadrage -> plan -> code -> tests + contrôles -> Demande de fusion -> Validation humaine\n           (intake)   (.factory-  (code +   (tests, lint,       (jamais fusionnée\n                       plan.md)    tests)    lecture seule)      automatiquement)',
    docsRulesTitle: 'Règles immuables',
    docsRule1Title: 'Zéro emoji & code minimal',
    docsRule1Desc:
      'Aucun emoji dans le code, les commentaires, les messages de validation ou la documentation. Repères : &le; 30 lignes par fonction, &le; 200 lignes par fichier. Expliquer le <em>pourquoi</em>, jamais le <em>quoi</em>.',
    docsRule2Title: 'Séparation Usine / Produit',
    docsRule2Desc:
      'Pendant <code>/factory-build</code>, les agents ne modifient jamais les fichiers de l’usine (<code>AGENTS.md</code>, <code>CLAUDE.md</code>, <code>REVIEW.md</code>, <code>factory.policy.yaml</code>, <code>.agents/</code>, <code>.claude/</code>).',
    docsJidokaTitle: 'Contrôles Jidoka & Sécurité',
    docsTblGate: 'Contrôle',
    docsTblMode: 'Mode',
    docsTblEnforces: 'Ce qu’il vérifie',
    docsModeReadOnly: 'lecture seule',
    docsSlopDesc:
      'Respect strict du plan, zéro emoji, zéro code mort ni dépendance inutile, preuve réelle d’exécution (2 retours maximum).',
    docsSecDesc:
      'Niveaux de risque <code>REVIEW.md</code> (Faible / Moyen / Élevé), aucun secret en dur, validation des entrées et règles <code>ShellPlan</code> / <code>Canary</code>.',
    docsCopyValidate: 'Copier validate',
    docsRepoTitle: 'Dépôt & Ressources',
    docsCardGhTitle: 'Dépôt GitHub',
    docsCardGhDesc: 'Code source, agents spécialisés, contrôles et versions',
    docsCardReadmeDesc: 'Présentation synthétique en un écran et démarrage rapide',
    docsCardReviewDesc: 'Niveaux de revue selon le risque (Faible / Moyen / Élevé)',
  },
};

const QUICKSTART_STEPS = {
  init: {
    cmd: 'npx skills add karimgamin2000-beep/agy-factory',
    desc: {
      en: 'Installs all 5 self-contained <code>agy-factory</code> skills across <code>Antigravity</code>, <code>Claude Code</code>, <code>Codex</code>, <code>Grok Build</code>, and 20+ agents via <code>skills.sh</code>.',
      fr: 'Installe les 5 skills autonomes <code>agy-factory</code> dans <code>Antigravity</code>, <code>Claude Code</code>, <code>Codex</code>, <code>Grok Build</code> et 20+ agents via <code>skills.sh</code>.',
    },
    code: `<span class="t-prompt">$</span> npx skills add karimgamin2000-beep/agy-factory

<span class="t-muted">Discovered 5 skills in karimgamin2000-beep/agy-factory:</span>
  <span class="t-add">+</span> setup-factory         <span class="t-muted">(AGENTS.md, ABOUT.md &amp; policy)</span>
  <span class="t-add">+</span> factory-build         <span class="t-muted">(5-stage Build Line + workers)</span>
  <span class="t-add">+</span> factory-retro         <span class="t-muted">(PR audit &amp; retro diffs)</span>
  <span class="t-add">+</span> jidoka-slop-guard     <span class="t-muted">(read-only anti-slop gate)</span>
  <span class="t-add">+</span> jidoka-security-guard <span class="t-muted">(read-only REVIEW.md &amp; ShellPlan)</span>`,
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

const COMPATIBLE_AGENTS = [
  {
    id: 'agy',
    name: 'Antigravity',
    native: true,
    paths: '<code>.agents/skills/</code>, <code>.agents/workers/</code> &amp; <code>AGENTS.md</code>',
    icon: './assets/agents/antigravity.svg',
  },
  {
    id: 'claude',
    name: 'Claude Code',
    native: true,
    paths: '<code>.claude/commands/</code>, <code>.claude/agents/</code> &amp; <code>CLAUDE.md</code>',
    icon: './assets/agents/claude.svg',
  },
  {
    id: 'codex',
    name: 'OpenAI Codex',
    native: true,
    paths: '<code>.codex/skills/</code> &amp; <code>AGENTS.md</code>',
    icon: './assets/agents/openai.svg',
  },
  {
    id: 'grok-build',
    name: 'Grok Build',
    native: true,
    paths: '<code>.grok/rules/</code> &amp; <code>AGENTS.md</code>',
    icon: './assets/agents/grok.svg',
  },
  {
    id: 'copilot',
    name: 'GitHub Copilot',
    native: false,
    paths: '<code>AGENTS.md</code> &amp; <code>.agents/skills/</code>',
    icon: './assets/agents/githubcopilot.svg',
  },
  {
    id: 'vscode',
    name: 'VS Code',
    native: false,
    paths: '<code>AGENTS.md</code> &amp; <code>.agents/skills/</code>',
    icon: './assets/agents/vscode.svg',
  },
  {
    id: 'devin',
    name: 'Devin',
    native: false,
    paths: '<code>AGENTS.md</code> &amp; <code>.agents/skills/</code>',
    icon: './assets/agents/devin.svg',
  },
  {
    id: 'cline',
    name: 'Cline',
    native: false,
    paths: '<code>AGENTS.md</code> &amp; project rules',
    icon: './assets/agents/cline.svg',
  },
  {
    id: 'opencode',
    name: 'OpenCode',
    native: false,
    paths: '<code>.agents/skills/</code> &amp; <code>AGENTS.md</code>',
    icon: './assets/agents/opencode.svg',
  },
];

let currentLang = 'en';
let currentStage = 'brief';
let currentTerm = 'init';
let selectedAgentId = null;
let hoveredAgentId = null;

function renderAgentsMeta() {
  const metaEl = document.getElementById('agents-strip-meta');
  if (!metaEl) return;
  const dict = I18N[currentLang];
  const activeId = hoveredAgentId || selectedAgentId;
  const agent = COMPATIBLE_AGENTS.find((item) => item.id === activeId);
  if (!agent) {
    metaEl.innerHTML = dict.agentsMetaDefault;
    return;
  }
  const modeLabel = agent.native ? dict.agentsModeNative : dict.agentsModeStandard;
  metaEl.innerHTML = `<strong>${agent.name}</strong> &middot; ${modeLabel} &mdash; ${dict.agentsInstallPrefix} ${agent.paths}`;
}

function syncAgentSelection() {
  document.querySelectorAll('.agent-item').forEach((btn) => {
    const selected = btn.dataset.agent === selectedAgentId;
    btn.classList.toggle('is-selected', selected);
    if (btn.getAttribute('aria-pressed') !== null) {
      btn.setAttribute('aria-pressed', String(selected));
    }
  });
}

function buildAgentGroup(isClone) {
  const group = document.createElement('div');
  group.className = 'agents-marquee-group';
  if (isClone) group.setAttribute('aria-hidden', 'true');

  COMPATIBLE_AGENTS.forEach((agent) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'agent-item';
    btn.dataset.agent = agent.id;
    if (isClone) {
      btn.tabIndex = -1;
    } else {
      btn.setAttribute('aria-pressed', 'false');
    }
    const dot = agent.native ? '<span class="agent-badge-dot" aria-hidden="true"></span>' : '';
    btn.innerHTML = `<span class="agent-icon"><img class="agent-icon-img" src="${agent.icon}" alt="" width="22" height="22" decoding="async" /></span><span>${agent.name}</span>${dot}`;

    btn.addEventListener('mouseenter', () => {
      hoveredAgentId = agent.id;
      renderAgentsMeta();
    });
    btn.addEventListener('mouseleave', () => {
      hoveredAgentId = null;
      renderAgentsMeta();
    });
    btn.addEventListener('focus', () => {
      hoveredAgentId = agent.id;
      renderAgentsMeta();
    });
    btn.addEventListener('blur', () => {
      hoveredAgentId = null;
      renderAgentsMeta();
    });
    btn.addEventListener('click', () => {
      selectedAgentId = selectedAgentId === agent.id ? null : agent.id;
      syncAgentSelection();
      renderAgentsMeta();
    });

    group.appendChild(btn);
  });

  return group;
}

function renderAgentsMarquee() {
  const track = document.getElementById('agents-marquee-track');
  if (!track) return;
  track.innerHTML = '';
  track.appendChild(buildAgentGroup(false));
  track.appendChild(buildAgentGroup(true));
  renderAgentsMeta();
}

function applyI18n(lang) {
  currentLang = lang === 'fr' ? 'fr' : 'en';
  document.documentElement.lang = currentLang;
  try {
    localStorage.setItem('agyFactoryLang', currentLang);
  } catch {
    // Ignore storage errors
  }
  const dict = I18N[currentLang];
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
  document.querySelectorAll('[data-i18n-html]').forEach((el) => {
    const key = el.getAttribute('data-i18n-html');
    if (dict[key]) el.innerHTML = dict[key];
  });
  document.querySelectorAll('.lang-btn').forEach((btn) => {
    const active = btn.dataset.lang === currentLang;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', String(active));
  });
  renderQuickStart();
  renderAgentsMeta();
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

  let initialLang = 'en';
  try {
    initialLang = localStorage.getItem('agyFactoryLang') || 'en';
  } catch {
    initialLang = 'en';
  }
  renderAgentsMarquee();
  applyI18n(initialLang);
  setupScrollReveal();
});

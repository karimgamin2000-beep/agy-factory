import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { generateAgyFiles } from './adapters/agy.js';
import { generateClaudeFiles } from './adapters/claude.js';
import { generateCodexFiles } from './adapters/codex.js';
import { generateCursorFiles } from './adapters/cursor.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const REPO_ROOT = path.resolve(__dirname, '..');
export const CORE_DIR = path.join(REPO_ROOT, 'core');
export const SKILLS_DIR = path.join(REPO_ROOT, 'skills');

export const SUPPORTED_HARNESSES = ['agy', 'claude', 'codex', 'cursor'];

function buildPolicyHeader(harnesses) {
  const harnessList = harnesses.map((h) => `  - ${h}`).join('\n');
  return `# agy-factory Policy Configuration
version: 1
factory_version: 0.1.0
mantra: "Build a software factory that doesn't produce AI Slop"
primary_harness: ${harnesses.includes('agy') ? 'agy' : harnesses[0]}
supported_harnesses:
${harnessList}

anti_slop:
  minimal_diffs: true
  forbid_emojis: true
  forbid_dead_code: true
  forbid_unused_dependencies: true
  require_execution_proof: true
  max_function_lines: 30
  max_file_lines: 200
  require_lint_green: true`;
}

function buildPolicyGates(options) {
  return `factory_boundary:
  protect_factory_files_during_build: true
  protected_paths:
    - AGENTS.md
    - CLAUDE.md
    - REVIEW.md
    - factory.policy.yaml
    - .agents/
    - .claude/
    - .codex/
    - .cursor/

git_workflow:
  branch_prefix_feat: "feat/factory-"
  branch_prefix_fix: "fix/factory-"
  forbid_direct_main_commit: true
  forbid_auto_merge: true

jidoka:
  enforce_read_only_inspectors: true
  stop_line_on_failure: true
  max_builder_retries: 5
  max_review_cycles: 2
  risk_tiered_review: true`;
}

function buildPolicyTail(options) {
  return `security:
  shellplan_canary:
    enabled: ${options.security ? 'true' : 'false'}
    typed_actions_only: true
    forbid_raw_shell_concatenation: true
    canary_leak_detection: true

pipeline:
  default_line: build-line
  stages:
    - brief
    - plan
    - code
    - test
    - deploy
`;
}

function buildPolicyYaml(harnesses, options) {
  return `${buildPolicyHeader(harnesses)}\n\n${buildPolicyGates(options)}\n\n${buildPolicyTail(options)}`;
}

function buildAgentsMd(options) {
  return `# AGENTS.md — agy-factory

> Mantra: **Build a software factory that doesn't produce AI Slop.**

## Immutable Rules (Never Relaxed by Agents or \`/factory-retro\`)
1. **Zero emojis**: Never use emojis in code, comments, commit messages, PRs, or docs.
2. **Minimal code**: Shortest correct, readable diff. Indicative limits: <= 30 lines/function, <= 200 lines/file. Delete rather than add.
3. **Minimal comments**: Explain *why*, never *what*, and only when non-obvious.
4. **Factory vs Product**: Never modify factory files (\`AGENTS.md\`, \`CLAUDE.md\`, \`REVIEW.md\`, \`factory.policy.yaml\`, \`.agents/\`, \`.claude/\`, \`.codex/\`, \`.cursor/\`) during \`/factory-build\`.
5. **No code without an approved plan**: \`worker-architect\` must write \`.factory-plan.md\` first.

## 5-Step Architecture Blueprint
1. **Workers**: \`intake\` (brief), \`architect\` (plan), \`builder\` (code), \`verifier\` (test & deploy).
2. **Factory Lines**: \`build-line\` (\`brief -> plan -> code -> test -> deploy\`).
3. **Jidoka Inspectors (Read-Only)**: \`jidoka-slop-guard\`${options.security ? ' & `jidoka-security-guard`' : ''}.
4. **Main Agent Plugins**: \`/factory-build\` (deliver feature/fix) and \`/factory-retro\` (audit & improve factory).
5. **Policy & Review**: \`factory.policy.yaml\` and \`REVIEW.md\`.

## Git & Delivery Rules
- Work on \`feat/factory-<slug>\` or \`fix/factory-<slug>\`; never commit directly to \`main\` unless explicitly asked.
- Use Conventional Commits (\`feat:\`, \`fix:\`, \`chore:\`). Never use \`--force\` on \`main\` or \`--no-verify\`.
- Execution proof required: never report done without running real tests, lint, and build commands.
- Stop the line (Jidoka): if an inspector flags a defect, halt and fix before advancing.
`;
}

export function resolveHarnesses(harnessArg) {
  if (!harnessArg || harnessArg === 'all' || harnessArg === 'agent') {
    return [...SUPPORTED_HARNESSES];
  }
  const requested = harnessArg
    .split(',')
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean);
  for (const h of requested) {
    if (!SUPPORTED_HARNESSES.includes(h)) {
      throw new Error(
        `Unsupported harness "${h}". Supported: ${SUPPORTED_HARNESSES.join(', ')}, all`
      );
    }
  }
  return [...new Set(requested)];
}

function buildEslintConfig() {
  return `// Agent-Native ESLint Flat Config (inspired by Factory-AI/eslint-plugin)
// Enforces hard guardrails so coding agents self-correct to "Lint Green".
export default [
  {
    ignores: ['node_modules/**', 'dist/**', 'build/**', 'coverage/**'],
  },
  {
    rules: {
      'max-lines': ['error', { max: 200, skipBlankLines: true, skipComments: true }],
      'max-lines-per-function': ['error', { max: 30, skipBlankLines: true, skipComments: true }],
      'no-warning-comments': ['warn', { terms: ['todo', 'fixme', 'xxx'], location: 'start' }],
      'no-console': ['warn', { allow: ['warn', 'error'] }],
      'no-unused-vars': 'error',
      'prefer-const': 'error',
      'no-var': 'error',
      eqeqeq: ['error', 'always'],
    },
  },
];
`;
}

function collectAdapterFiles(harnesses, options, files) {
  const adapters = {
    agy: generateAgyFiles,
    claude: generateClaudeFiles,
    codex: generateCodexFiles,
    cursor: generateCursorFiles,
  };
  for (const h of harnesses) {
    for (const [k, v] of adapters[h](SKILLS_DIR, options)) files.set(k, v);
  }
}

function writeGeneratedFiles(targetDir, files, force) {
  const written = [];
  const skipped = [];
  for (const [relPath, content] of files.entries()) {
    const absPath = path.join(targetDir, relPath);
    if (fs.existsSync(absPath) && !force) {
      skipped.push(relPath);
      continue;
    }
    fs.mkdirSync(path.dirname(absPath), { recursive: true });
    fs.writeFileSync(absPath, content, 'utf8');
    written.push(relPath);
  }
  return { written, skipped };
}

export function generateFactory(
  targetDir,
  { harness = 'agy', security = true, eslint = false, force = false } = {}
) {
  const harnesses = resolveHarnesses(harness);
  const options = { security, eslint };
  const files = new Map();

  files.set('AGENTS.md', buildAgentsMd(options));
  files.set('REVIEW.md', fs.readFileSync(path.join(REPO_ROOT, 'REVIEW.md'), 'utf8'));
  files.set('factory.policy.yaml', buildPolicyYaml(harnesses, options));
  if (eslint) files.set('eslint.config.mjs', buildEslintConfig());

  collectAdapterFiles(harnesses, options, files);
  const { written, skipped } = writeGeneratedFiles(targetDir, files, force);
  return { harnesses, written, skipped };
}

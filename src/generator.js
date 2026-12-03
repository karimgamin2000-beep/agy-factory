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

export const SUPPORTED_HARNESSES = ['agy', 'claude', 'codex', 'cursor'];

function buildPolicyYaml(harnesses, options) {
  const harnessList = harnesses.map((h) => `  - ${h}`).join('\n');
  return `# agy-factory Policy Configuration
version: 1
mantra: "Build a software factory that doesn't produce AI Slop"
primary_harness: ${harnesses.includes('agy') ? 'agy' : harnesses[0]}
supported_harnesses:
${harnessList}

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

function buildAgentsMd(options) {
  return `# AGENTS.md — agy-factory

> Mantra: **Build a software factory that doesn't produce AI Slop.**

## 5-Step Architecture Blueprint
1. **Workers**: \`intake\` (brief), \`architect\` (plan), \`builder\` (code), \`verifier\` (test & deploy).
2. **Factory Lines**: \`build-line\` (\`brief -> plan -> code -> test -> deploy\`).
3. **Jidoka Inspectors (Read-Only)**: \`jidoka-slop-guard\`${options.security ? ' & `jidoka-security-guard`' : ''}.
4. **Main Agent Plugin**: \`/factory-build\` on-demand trigger.
5. **Policy & Review**: \`factory.policy.yaml\` and \`REVIEW.md\`.

## Non-Negotiable Rules
- **Minimal diffs**: Touch only what is required by the approved plan.
- **Zero dead code / zero unused dependencies**: Clean up everything you don't wire up.
- **Execution proof**: Never report done without running real tests/build commands.
- **Stop the line (Jidoka)**: If an inspector flags a defect, halt and fix before advancing.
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

export function generateFactory(targetDir, { harness = 'agy', security = true, force = false } = {}) {
  const harnesses = resolveHarnesses(harness);
  const options = { security };
  const files = new Map();

  // Shared root files
  files.set('AGENTS.md', buildAgentsMd(options));
  files.set('REVIEW.md', fs.readFileSync(path.join(REPO_ROOT, 'REVIEW.md'), 'utf8'));
  files.set('factory.policy.yaml', buildPolicyYaml(harnesses, options));

  // Harness-specific adapters
  if (harnesses.includes('agy')) {
    for (const [k, v] of generateAgyFiles(CORE_DIR, options)) files.set(k, v);
  }
  if (harnesses.includes('claude')) {
    for (const [k, v] of generateClaudeFiles(CORE_DIR, options)) files.set(k, v);
  }
  if (harnesses.includes('codex')) {
    for (const [k, v] of generateCodexFiles(CORE_DIR, options)) files.set(k, v);
  }
  if (harnesses.includes('cursor')) {
    for (const [k, v] of generateCursorFiles(CORE_DIR, options)) files.set(k, v);
  }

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

  return { harnesses, written, skipped };
}

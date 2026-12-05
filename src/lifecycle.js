import fs from 'node:fs';
import path from 'node:path';
import { SKILLS_DIR, REPO_ROOT, generateFactory, resolveHarnesses } from './generator.js';
import { generateAgyFiles } from './adapters/agy.js';
import { generateClaudeFiles } from './adapters/claude.js';
import { generateCodexFiles } from './adapters/codex.js';
import { generateCursorFiles } from './adapters/cursor.js';

function getPackageVersion() {
  const pkg = JSON.parse(fs.readFileSync(path.join(REPO_ROOT, 'package.json'), 'utf8'));
  return pkg.version || '0.1.0';
}

function parseInstalledPolicy(targetDir) {
  const policyPath = path.join(targetDir, 'factory.policy.yaml');
  if (!fs.existsSync(policyPath)) return null;
  const raw = fs.readFileSync(policyPath, 'utf8');
  const ver = raw.match(/factory_version:\s*([^\s]+)/)?.[1] || '0.0.0';
  const sec = raw.match(/shellplan_canary:\s*[\s\S]*?enabled:\s*(true|false)/)?.[1] !== 'false';
  const matches = [...raw.matchAll(/^\s*-\s+(agy|claude|codex|cursor)\s*$/gm)].map((m) => m[1]);
  return {
    policyPath,
    version: ver,
    security: sec,
    harnesses: matches.length > 0 ? [...new Set(matches)] : ['agy'],
  };
}

function collectManagedFiles(harnesses, options) {
  const files = new Map();
  files.set('REVIEW.md', fs.readFileSync(path.join(REPO_ROOT, 'REVIEW.md'), 'utf8'));
  const adapters = {
    agy: generateAgyFiles,
    claude: generateClaudeFiles,
    codex: generateCodexFiles,
    cursor: generateCursorFiles,
  };
  for (const h of harnesses) {
    for (const [k, v] of adapters[h](SKILLS_DIR, options)) {
      if (k !== 'CLAUDE.md') files.set(k, v);
    }
  }
  return files;
}

export function updateFactory(targetDir, { check = false, harness = null } = {}) {
  const policy = parseInstalledPolicy(targetDir);
  if (!policy) {
    throw new Error('No factory.policy.yaml found. Run "agy-factory setup-factory" or "agy-factory init" first.');
  }
  const latestVersion = getPackageVersion();
  const harnesses = harness ? resolveHarnesses(harness) : policy.harnesses;
  if (check) {
    return {
      currentVersion: policy.version,
      latestVersion,
      outdated: policy.version !== latestVersion,
      harnesses,
      updated: [],
    };
  }
  const files = collectManagedFiles(harnesses, { security: policy.security });
  const updated = [];
  for (const [relPath, content] of files.entries()) {
    const absPath = path.join(targetDir, relPath);
    fs.mkdirSync(path.dirname(absPath), { recursive: true });
    fs.writeFileSync(absPath, content, 'utf8');
    updated.push(relPath);
  }
  return { currentVersion: policy.version, latestVersion, outdated: policy.version !== latestVersion, harnesses, updated };
}

function detectProjectMeta(targetDir, name, stack) {
  const pkgPath = path.join(targetDir, 'package.json');
  let pkg = null;
  if (fs.existsSync(pkgPath)) {
    try { pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8')); } catch { pkg = null; }
  }
  const detectedName = name || pkg?.name || path.basename(targetDir);
  const detectedStack = stack || (pkg ? 'Node.js' : fs.existsSync(path.join(targetDir, 'pyproject.toml')) ? 'Python' : 'General');
  const scripts = pkg?.scripts || {};
  return { name: detectedName, stack: detectedStack, scripts };
}

function buildAboutMd(meta) {
  const testCmd = meta.scripts.test || 'define test command';
  const lintCmd = meta.scripts.lint || 'agy-factory lint --target .';
  const buildCmd = meta.scripts.build || 'define build command';
  return `# ABOUT.md — ${meta.name}

- **Stack**: ${meta.stack}
- **Status**: active

## Overview
Describe what ${meta.name} does, its main users, and what is out of scope.

## Commands
- **Test**: \`${testCmd}\`
- **Lint**: \`${lintCmd}\`
- **Build**: \`${buildCmd}\`

## Architecture & Entry Points
- \`src/\`: core application code
- \`test/\`: automated tests

## Factory References
- [AGENTS.md](./AGENTS.md): immutable rules and agent workflow
- [REVIEW.md](./REVIEW.md): risk-tiered review gates
- [factory.policy.yaml](./factory.policy.yaml): anti-slop & Jidoka configuration
`;
}

function buildReadmeMd(meta) {
  const testCmd = meta.scripts.test || 'define test command';
  const lintCmd = meta.scripts.lint || 'agy-factory lint --target .';
  const buildCmd = meta.scripts.build || 'define build command';
  return `# ${meta.name}

> Stack: **${meta.stack}**

## Overview
Short description of ${meta.name}. See [ABOUT.md](./ABOUT.md) for architecture and context.

## Quickstart
- **Test**: \`${testCmd}\`
- **Lint**: \`${lintCmd}\`
- **Build**: \`${buildCmd}\`

## Documentation & Agent Workflow
- [ABOUT.md](./ABOUT.md): project context, entry points, and conventions
- [AGENTS.md](./AGENTS.md): AI agent rules and \`agy-factory\` workflow
- [REVIEW.md](./REVIEW.md): risk-tiered review gates
`;
}

function writeDocIfNeeded(targetDir, relPath, content, force, written, skipped) {
  const absPath = path.join(targetDir, relPath);
  if (!fs.existsSync(absPath) || force) {
    fs.writeFileSync(absPath, content, 'utf8');
    written.push(relPath);
  } else {
    skipped.push(relPath);
  }
}

export function setupFactory(
  targetDir,
  { name = '', stack = '', harness = 'agy', eslint = false, security = true, force = false } = {}
) {
  const initRes = generateFactory(targetDir, { harness, security, eslint, force });
  const meta = detectProjectMeta(targetDir, name, stack);
  const written = [...initRes.written];
  const skipped = [...initRes.skipped];

  writeDocIfNeeded(targetDir, 'ABOUT.md', buildAboutMd(meta), force, written, skipped);
  writeDocIfNeeded(targetDir, 'README.md', buildReadmeMd(meta), force, written, skipped);

  const agentsPath = path.join(targetDir, 'AGENTS.md');
  if (fs.existsSync(agentsPath)) {
    const agents = fs.readFileSync(agentsPath, 'utf8');
    if (!agents.includes('ABOUT.md')) {
      fs.writeFileSync(agentsPath, `${agents.trim()}\n\n## Project Context\n- Read \`ABOUT.md\` and \`README.md\` first for project stack, commands, and architecture references.\n`, 'utf8');
    }
  }
  return { harnesses: initRes.harnesses, written, skipped, project: meta.name };
}

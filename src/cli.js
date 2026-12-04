import path from 'node:path';
import { generateFactory, SUPPORTED_HARNESSES } from './generator.js';
import { setupFactory, updateFactory } from './lifecycle.js';
import { formatLintIssue, lintFactoryProject } from './linter.js';
import { evaluateAgentReadiness } from './readiness.js';
import { validateFactory } from './validator.js';

const HELP = `agy-factory — Build a software factory that doesn't produce AI Slop

Usage:
  agy-factory setup-factory [options]  Initialize project with AGENTS.md, ABOUT.md & factory skills
  agy-factory init [options]           Initialize agy-factory in target directory
  agy-factory update [options]         Update managed skills/workers without overwriting ABOUT.md
  agy-factory validate [options]       Validate factory specs, Jidoka read-only gates, and secrets
  agy-factory lint [options]           Run programmatic anti-slop & Factory AI lint rules
  agy-factory readiness [options]      Audit repository Agent Readiness score (0-100)
  agy-factory --help                   Show this help

Options (setup-factory / init):
  --harness <list>   Target harness: agent (universal), ${SUPPORTED_HARNESSES.join(', ')}, all (default: agy)
  --target <dir>     Target directory (default: .)
  --name <name>      Project name for ABOUT.md (setup-factory)
  --stack <stack>    Tech stack for ABOUT.md (setup-factory)
  --eslint           Also generate eslint.config.mjs inspired by @factory/eslint-plugin
  --no-security      Disable ShellPlan/Canary security module in policy
  --force            Overwrite existing files

Options (update):
  --check            Check if installed factory skills are outdated without writing
  --harness <list>   Override harnesses to update
`;

export function parseArgs(argv) {
  const args = argv.slice(2);
  const command = args[0] && !args[0].startsWith('-') ? args[0] : null;
  const flags = {
    harness: 'agy',
    target: '.',
    name: '',
    stack: '',
    security: true,
    eslint: false,
    check: false,
    force: false,
    help: false,
  };
  for (let i = command ? 1 : 0; i < args.length; i++) {
    const arg = args[i];
    if (arg === '--help' || arg === '-h') flags.help = true;
    else if (arg === '--no-security') flags.security = false;
    else if (arg === '--eslint') flags.eslint = true;
    else if (arg === '--check') flags.check = true;
    else if (arg === '--force') flags.force = true;
    else if (arg === '--harness' && args[i + 1]) flags.harness = args[++i];
    else if (arg === '--target' && args[i + 1]) flags.target = args[++i];
    else if (arg === '--name' && args[i + 1]) flags.name = args[++i];
    else if (arg === '--stack' && args[i + 1]) flags.stack = args[++i];
    else throw new Error(`Unknown or incomplete flag: ${arg}`);
  }
  return { command, flags };
}

function printWriteSummary(label, result) {
  console.log(`${label} (${result.harnesses.join(', ')})`);
  console.log(`Written (${result.written.length}):`);
  for (const f of result.written) console.log(`  + ${f}`);
  if (result.skipped.length > 0) {
    console.log(`Skipped existing (${result.skipped.length}, use --force to overwrite):`);
    for (const f of result.skipped) console.log(`  ~ ${f}`);
  }
}

function handleInit(targetDir, flags) {
  const res = generateFactory(targetDir, flags);
  printWriteSummary('agy-factory initialized for:', res);
  return 0;
}

function handleSetupFactory(targetDir, flags) {
  const res = setupFactory(targetDir, flags);
  printWriteSummary(`setup-factory complete for "${res.project}"`, res);
  return 0;
}

function handleUpdate(targetDir, flags) {
  const res = updateFactory(targetDir, { check: flags.check, harness: flags.harness === 'agy' ? null : flags.harness });
  if (flags.check) {
    console.log(`Factory version: installed=${res.currentVersion}, latest=${res.latestVersion} (${res.outdated ? 'update available' : 'up to date'})`);
    return res.outdated ? 2 : 0;
  }
  console.log(`Updated ${res.updated.length} managed factory files for: ${res.harnesses.join(', ')}`);
  return 0;
}

function handleValidate(targetDir) {
  const res = validateFactory(targetDir);
  if (!res.ok) {
    console.error(`Validation FAILED (${res.errors.length} error(s)):`);
    for (const err of res.errors) console.error(`  x ${err}`);
    return 1;
  }
  console.log(`Validation PASSED (${res.checkedFiles} markdown files checked).`);
  for (const w of res.warnings) console.warn(`  ! ${w}`);
  return 0;
}

function handleLint(targetDir) {
  const res = lintFactoryProject(targetDir);
  for (const issue of res.issues) {
    (issue.severity === 'error' ? console.error : console.warn)(`  ${formatLintIssue(issue)}`);
  }
  if (!res.ok) {
    console.error(`Lint FAILED: ${res.errors.length} error(s), ${res.warnings.length} warning(s) across ${res.checkedFiles} files.`);
    return 1;
  }
  console.log(`Lint GREEN: 0 errors, ${res.warnings.length} warning(s) across ${res.checkedFiles} files.`);
  return 0;
}

function handleReadiness(targetDir) {
  const res = evaluateAgentReadiness(targetDir);
  console.log(`Agent Readiness: ${res.score}/${res.maxScore} (${res.level})`);
  for (const c of res.checks) console.log(`  [${c.passed ? 'PASS' : 'MISS'}] ${c.label} (${c.weight} pts)`);
  if (res.recommendations.length > 0) {
    console.log('Next actions:');
    for (const r of res.recommendations) console.log(`  - ${r}`);
  }
  return 0;
}

export function runCli(argv = process.argv) {
  const { command, flags } = parseArgs(argv);
  if (flags.help || !command) { console.log(HELP); return 0; }
  const targetDir = path.resolve(flags.target);
  const handlers = {
    init: () => handleInit(targetDir, flags),
    'setup-factory': () => handleSetupFactory(targetDir, flags),
    update: () => handleUpdate(targetDir, flags),
    validate: () => handleValidate(targetDir),
    lint: () => handleLint(targetDir),
    readiness: () => handleReadiness(targetDir),
  };
  if (handlers[command]) return handlers[command]();
  console.error(`Unknown command: ${command}\n`);
  console.log(HELP);
  return 1;
}

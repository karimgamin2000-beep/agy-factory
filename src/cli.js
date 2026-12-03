import path from 'node:path';
import { generateFactory, SUPPORTED_HARNESSES } from './generator.js';
import { validateFactory } from './validator.js';

const HELP = `agy-factory — Build a software factory that doesn't produce AI Slop

Usage:
  agy-factory init [options]       Initialize agy-factory in target directory
  agy-factory validate [options]   Validate factory specs, Jidoka read-only gates, and secrets
  agy-factory --help               Show this help

Options (init):
  --harness <list>   Target harness: agent (universal), ${SUPPORTED_HARNESSES.join(', ')}, all (default: agy)
  --target <dir>     Target directory (default: .)
  --no-security      Disable ShellPlan/Canary security module in policy
  --force            Overwrite existing files

Options (validate):
  --target <dir>     Directory to validate (default: .)
`;

export function parseArgs(argv) {
  const args = argv.slice(2);
  const command = args[0] && !args[0].startsWith('-') ? args[0] : null;
  const flags = {
    harness: 'agy',
    target: '.',
    security: true,
    force: false,
    help: false,
  };

  for (let i = command ? 1 : 0; i < args.length; i++) {
    const arg = args[i];
    if (arg === '--help' || arg === '-h') flags.help = true;
    else if (arg === '--no-security') flags.security = false;
    else if (arg === '--force') flags.force = true;
    else if (arg === '--harness' && args[i + 1]) flags.harness = args[++i];
    else if (arg === '--target' && args[i + 1]) flags.target = args[++i];
    else throw new Error(`Unknown or incomplete flag: ${arg}`);
  }

  return { command, flags };
}

export function runCli(argv = process.argv) {
  const { command, flags } = parseArgs(argv);

  if (flags.help || !command) {
    console.log(HELP);
    return 0;
  }

  const targetDir = path.resolve(flags.target);

  if (command === 'init') {
    const result = generateFactory(targetDir, {
      harness: flags.harness,
      security: flags.security,
      force: flags.force,
    });
    console.log(`agy-factory initialized for: ${result.harnesses.join(', ')}`);
    console.log(`Written (${result.written.length}):`);
    for (const f of result.written) console.log(`  + ${f}`);
    if (result.skipped.length > 0) {
      console.log(`Skipped existing (${result.skipped.length}, use --force to overwrite):`);
      for (const f of result.skipped) console.log(`  ~ ${f}`);
    }
    return 0;
  }

  if (command === 'validate') {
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

  console.error(`Unknown command: ${command}\n`);
  console.log(HELP);
  return 1;
}

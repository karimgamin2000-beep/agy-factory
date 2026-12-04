import fs from 'node:fs';
import path from 'node:path';

const CODE_EXTS = new Set(['.js', '.mjs', '.cjs', '.ts', '.tsx', '.jsx', '.py']);
const IGNORE_DIRS = new Set(['node_modules', '.git', 'dist', 'build', '.next', 'coverage', 'docs']);
const EMOJI_RE = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u;
const COMMENT_TODO_RE = /(?:\/\/|#|\*)\s*.*\b(TODO|FIXME|XXX)\b/;

function parsePolicyLimits(targetDir) {
  const defaults = { maxFileLines: 200, maxFunctionLines: 30, forbidEmojis: true };
  const candidates = [
    path.join(targetDir, 'factory.policy.yaml'),
    path.join(targetDir, 'core', 'factory.policy.yaml'),
  ];
  const policyPath = candidates.find((p) => fs.existsSync(p));
  if (!policyPath) return defaults;
  const raw = fs.readFileSync(policyPath, 'utf8');
  const fileMatch = raw.match(/max_file_lines:\s*(\d+)/);
  const fnMatch = raw.match(/max_function_lines:\s*(\d+)/);
  const emojiMatch = raw.match(/forbid_emojis:\s*(true|false)/);
  return {
    maxFileLines: fileMatch ? Number(fileMatch[1]) : defaults.maxFileLines,
    maxFunctionLines: fnMatch ? Number(fnMatch[1]) : defaults.maxFunctionLines,
    forbidEmojis: emojiMatch ? emojiMatch[1] === 'true' : defaults.forbidEmojis,
  };
}

function collectCodeFiles(dir, acc = []) {
  if (!fs.existsSync(dir)) return acc;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (IGNORE_DIRS.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) collectCodeFiles(full, acc);
    else if (CODE_EXTS.has(path.extname(entry.name))) acc.push(full);
  }
  return acc;
}

function checkFunctionLengths(lines, rel, maxFnLines, issues) {
  const fnStartRe = /^\s*(?:export\s+)?(?:async\s+)?function\s+([A-Za-z0-9_$]+)|^\s*def\s+([A-Za-z0-9_]+)/;
  let active = null;
  let depth = 0;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (!active) {
      const m = line.match(fnStartRe);
      if (m && line.includes('{')) {
        active = { name: m[1] || m[2], start: i + 1 };
        depth = (line.match(/\{/g) || []).length - (line.match(/\}/g) || []).length;
        if (depth <= 0) active = null;
      }
      continue;
    }
    depth += (line.match(/\{/g) || []).length - (line.match(/\}/g) || []).length;
    if (depth <= 0) {
      const len = i + 1 - active.start + 1;
      if (len > maxFnLines) {
        issues.push({
          rule: 'anti-slop/max-function-lines',
          severity: 'error',
          file: rel,
          line: active.start,
          message: `Function "${active.name}" is ${len} lines (max ${maxFnLines}).`,
          fixHint: 'Split into smaller single-purpose helper functions.',
        });
      }
      active = null;
    }
  }
}

function checkLogBeforeThrow(lines, rel, issues) {
  for (let i = 0; i < lines.length - 1; i++) {
    const cur = lines[i];
    const next = lines[i + 1];
    if (/console\.(error|warn)\(|logger\.(error|warn)\(/.test(cur) && /^\s*throw\b/.test(next)) {
      issues.push({
        rule: 'factory/no-log-exception-with-throw',
        severity: 'warn',
        file: rel,
        line: i + 1,
        message: 'Avoid logging an error immediately before throwing it.',
        fixHint: 'Throw the error and let the top-level boundary log it once.',
      });
    }
  }
}

function checkFileRules(file, targetDir, policy, issues) {
  const rel = path.relative(targetDir, file).replace(/\\/g, '/');
  const content = fs.readFileSync(file, 'utf8');
  const lines = content.split(/\r?\n/);

  if (lines.length > policy.maxFileLines) {
    issues.push({
      rule: 'anti-slop/max-file-lines',
      severity: 'error',
      file: rel,
      line: 1,
      message: `File has ${lines.length} lines (max ${policy.maxFileLines}).`,
      fixHint: 'Extract cohesive modules into separate files.',
    });
  }

  for (let i = 0; i < lines.length; i++) {
    if (policy.forbidEmojis && EMOJI_RE.test(lines[i])) {
      issues.push({
        rule: 'anti-slop/no-emojis',
        severity: 'error',
        file: rel,
        line: i + 1,
        message: 'Emoji detected in source code.',
        fixHint: 'Remove emoji; use plain ASCII text.',
      });
    }
    if (!rel.startsWith('test/') && COMMENT_TODO_RE.test(lines[i])) {
      issues.push({
        rule: 'anti-slop/no-todo-placeholders',
        severity: 'warn',
        file: rel,
        line: i + 1,
        message: 'Unresolved TODO/FIXME placeholder.',
        fixHint: 'Implement the task or track it in Roadmap.md instead of code.',
      });
    }
  }

  checkFunctionLengths(lines, rel, policy.maxFunctionLines, issues);
  checkLogBeforeThrow(lines, rel, issues);
}

export function lintFactoryProject(targetDir) {
  const policy = parsePolicyLimits(targetDir);
  const files = collectCodeFiles(targetDir);
  const issues = [];

  for (const file of files) {
    checkFileRules(file, targetDir, policy, issues);
  }

  const errors = issues.filter((i) => i.severity === 'error');
  const warnings = issues.filter((i) => i.severity === 'warn');

  return {
    ok: errors.length === 0,
    checkedFiles: files.length,
    errors,
    warnings,
    issues,
  };
}

export function formatLintIssue(issue) {
  return `${issue.file}:${issue.line} [${issue.severity}] (${issue.rule}): ${issue.message} -> Fix: ${issue.fixHint}`;
}

import fs from 'node:fs';
import path from 'node:path';
import { validateSkillsLayout } from './skills-validator.js';

const SECRET_PATTERNS = [
  /ghp_[A-Za-z0-9]{20,}/,
  /sk-[A-Za-z0-9]{20,}/,
  /AIza[0-9A-Za-z\-_]{35}/,
  /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/,
];

function collectMarkdownFiles(dir, acc = []) {
  if (!fs.existsSync(dir)) return acc;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === 'node_modules' || entry.name === '.git') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) collectMarkdownFiles(full, acc);
    else if (entry.name.endsWith('.md') || entry.name.endsWith('.mdc')) acc.push(full);
  }
  return acc;
}

function checkRequiredFiles(targetDir, errors) {
  for (const file of ['AGENTS.md', 'REVIEW.md']) {
    if (!fs.existsSync(path.join(targetDir, file))) {
      errors.push(`Missing required root file: ${file}`);
    }
  }
  const hasPolicy =
    fs.existsSync(path.join(targetDir, 'factory.policy.yaml')) ||
    fs.existsSync(path.join(targetDir, 'core', 'factory.policy.yaml'));
  if (!hasPolicy) {
    errors.push('Missing factory.policy.yaml (expected at root or core/factory.policy.yaml)');
  }
}

function scanMarkdownFiles(targetDir, mdFiles, errors) {
  let inspectorCount = 0;
  for (const file of mdFiles) {
    const content = fs.readFileSync(file, 'utf8');
    const rel = path.relative(targetDir, file).replace(/\\/g, '/');
    if (rel.includes('jidoka-') && !rel.includes('/references/') && !rel.endsWith('README.md')) {
      inspectorCount++;
      if (!/mode:\s*read-only/i.test(content)) {
        errors.push(`Jidoka inspector "${rel}" must declare "mode: read-only"`);
      }
    }
    for (const pattern of SECRET_PATTERNS) {
      if (pattern.test(content)) errors.push(`Potential hardcoded secret detected in "${rel}"`);
    }
  }
  return inspectorCount;
}

export function validateFactory(targetDir) {
  const errors = [];
  const warnings = [];
  checkRequiredFiles(targetDir, errors);

  const mdFiles = collectMarkdownFiles(targetDir);
  const inspectorCount = scanMarkdownFiles(targetDir, mdFiles, errors);
  validateSkillsLayout(targetDir, errors);
  if (inspectorCount === 0) warnings.push('No Jidoka inspector markdown files found.');

  return { ok: errors.length === 0, errors, warnings, checkedFiles: mdFiles.length };
}

import fs from 'node:fs';
import path from 'node:path';

function readPackageScripts(targetDir) {
  const pkgPath = path.join(targetDir, 'package.json');
  if (!fs.existsSync(pkgPath)) return {};
  try {
    const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));
    return pkg.scripts || {};
  } catch {
    return {};
  }
}

function hasAnyFile(targetDir, candidates) {
  return candidates.some((rel) => fs.existsSync(path.join(targetDir, rel)));
}

function hasCiWorkflows(targetDir) {
  const wfDir = path.join(targetDir, '.github', 'workflows');
  if (!fs.existsSync(wfDir)) return false;
  return fs.readdirSync(wfDir).some((f) => f.endsWith('.yml') || f.endsWith('.yaml'));
}

function hasTests(targetDir) {
  if (hasAnyFile(targetDir, ['test', 'tests', '__tests__'])) return true;
  const srcDir = path.join(targetDir, 'src');
  if (!fs.existsSync(srcDir)) return false;
  return fs.readdirSync(srcDir).some((f) => /\.test\.|\.spec\./.test(f));
}

function hasLintGate(targetDir, scripts) {
  return (
    Boolean(scripts.lint || scripts.validate || scripts.typecheck) ||
    hasAnyFile(targetDir, ['eslint.config.js', 'eslint.config.mjs', '.eslintrc.json', '.eslintrc.js'])
  );
}

function buildChecks(targetDir, scripts) {
  return [
    { id: 'agents-md', label: 'AGENTS.md present', weight: 20, passed: fs.existsSync(path.join(targetDir, 'AGENTS.md')), hint: 'Run "agy-factory init" to generate AGENTS.md.' },
    { id: 'review-md', label: 'Risk-tiered REVIEW.md present', weight: 15, passed: fs.existsSync(path.join(targetDir, 'REVIEW.md')), hint: 'Add REVIEW.md with low/medium/high risk gates.' },
    { id: 'policy-yaml', label: 'Machine-readable factory.policy.yaml', weight: 15, passed: hasAnyFile(targetDir, ['factory.policy.yaml', 'core/factory.policy.yaml']), hint: 'Add factory.policy.yaml to configure anti-slop and Jidoka limits.' },
    { id: 'test-script', label: 'Automated test command in package.json or pyproject.toml', weight: 15, passed: Boolean(scripts.test) || fs.existsSync(path.join(targetDir, 'pyproject.toml')), hint: 'Define a fast "test" script in package.json.' },
    { id: 'lint-gate', label: 'Programmatic lint/validate gate configured', weight: 15, passed: hasLintGate(targetDir, scripts), hint: 'Add a "lint" script or run "agy-factory init --eslint".' },
    { id: 'ci-workflows', label: 'CI workflow configured (.github/workflows)', weight: 10, passed: hasCiWorkflows(targetDir), hint: 'Add a GitHub Actions workflow running lint and tests.' },
    { id: 'test-files', label: 'Test suite directory or test files present', weight: 10, passed: hasTests(targetDir), hint: 'Add unit tests in test/ or colocated *.test.* files.' },
  ];
}

function computeLevel(score) {
  if (score >= 85) return 'Level 4: Agent-Native';
  if (score >= 65) return 'Level 3: Guardrailed';
  if (score >= 40) return 'Level 2: Documented';
  return 'Level 1: Ad-Hoc';
}

export function evaluateAgentReadiness(targetDir) {
  const scripts = readPackageScripts(targetDir);
  const checks = buildChecks(targetDir, scripts);
  const score = checks.reduce((sum, c) => sum + (c.passed ? c.weight : 0), 0);
  const recommendations = checks.filter((c) => !c.passed).map((c) => `[${c.id}] ${c.hint}`);

  return {
    score,
    maxScore: 100,
    level: computeLevel(score),
    checks,
    recommendations,
  };
}

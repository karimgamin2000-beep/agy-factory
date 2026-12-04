import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { generateFactory, REPO_ROOT } from '../src/generator.js';
import { lintFactoryProject } from '../src/linter.js';
import { evaluateAgentReadiness } from '../src/readiness.js';

function withTempDir(fn) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'agy-lint-test-'));
  try {
    return fn(tmp);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
}

test('lintFactoryProject flags emojis and oversized functions', () => {
  withTempDir((dir) => {
    fs.mkdirSync(path.join(dir, 'src'), { recursive: true });
    const body = Array.from({ length: 35 }, (_, i) => `  const x${i} = ${i};`).join('\n');
    fs.writeFileSync(
      path.join(dir, 'src', 'bad.js'),
      `// \u{1F680}\nexport function tooLong() {\n${body}\n  return 1;\n}\n`,
      'utf8'
    );
    const res = lintFactoryProject(dir);
    assert.equal(res.ok, false);
    assert.ok(res.errors.some((e) => e.rule === 'anti-slop/no-emojis'));
    assert.ok(res.errors.some((e) => e.rule === 'anti-slop/max-function-lines'));
  });
});

test('init --eslint generates eslint.config.mjs and boosts readiness', () => {
  withTempDir((dir) => {
    generateFactory(dir, { harness: 'agy', eslint: true });
    assert.ok(fs.existsSync(path.join(dir, 'eslint.config.mjs')));
    const readiness = evaluateAgentReadiness(dir);
    assert.ok(readiness.score >= 65);
  });
});

test('repository self-lint is Lint GREEN and readiness is 100/100', () => {
  const lint = lintFactoryProject(REPO_ROOT);
  assert.equal(lint.ok, true, lint.errors.map((e) => `${e.file}:${e.line} ${e.message}`).join('; '));
  const readiness = evaluateAgentReadiness(REPO_ROOT);
  assert.equal(readiness.score, 100);
});

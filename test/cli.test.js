import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { generateFactory, REPO_ROOT } from '../src/generator.js';
import { validateFactory } from '../src/validator.js';

function withTempDir(fn) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'agy-factory-test-'));
  try {
    return fn(tmp);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
}

test('repository self-validates cleanly', () => {
  const res = validateFactory(REPO_ROOT);
  assert.equal(res.ok, true, `Expected ok, got errors: ${res.errors.join('; ')}`);
  assert.ok(res.checkedFiles >= 6);
});

test('init generates Antigravity (agy) native files with read-only Jidoka inspectors', () => {
  withTempDir((dir) => {
    const res = generateFactory(dir, { harness: 'agy', security: true });
    assert.deepEqual(res.harnesses, ['agy']);
    assert.ok(fs.existsSync(path.join(dir, 'AGENTS.md')));
    assert.ok(fs.existsSync(path.join(dir, 'REVIEW.md')));
    assert.ok(fs.existsSync(path.join(dir, 'factory.policy.yaml')));
    assert.ok(fs.existsSync(path.join(dir, '.agents/skills/factory-build/SKILL.md')));
    assert.ok(fs.existsSync(path.join(dir, '.agents/skills/factory-retro/SKILL.md')));
    assert.ok(fs.existsSync(path.join(dir, '.agents/skills/jidoka-slop-guard/SKILL.md')));
    assert.ok(fs.existsSync(path.join(dir, '.agents/skills/jidoka-security-guard/SKILL.md')));
    assert.ok(fs.existsSync(path.join(dir, '.agents/workers/intake.md')));

    const val = validateFactory(dir);
    assert.equal(val.ok, true);
  });
});

test('init --harness all generates agy, claude, codex, and cursor configs', () => {
  withTempDir((dir) => {
    const res = generateFactory(dir, { harness: 'all', security: true });
    assert.deepEqual(res.harnesses, ['agy', 'claude', 'codex', 'cursor']);
    assert.ok(fs.existsSync(path.join(dir, 'CLAUDE.md')));
    assert.ok(fs.existsSync(path.join(dir, '.claude/commands/factory-build.md')));
    assert.ok(fs.existsSync(path.join(dir, '.claude/commands/factory-retro.md')));
    assert.ok(fs.existsSync(path.join(dir, '.codex/skills/factory-build/SKILL.md')));
    assert.ok(fs.existsSync(path.join(dir, '.codex/skills/factory-retro/SKILL.md')));
    assert.ok(fs.existsSync(path.join(dir, '.cursor/rules/agy-factory.mdc')));

    const val = validateFactory(dir);
    assert.equal(val.ok, true);
  });
});

test('init --no-security disables shellplan_canary and omits security guard', () => {
  withTempDir((dir) => {
    generateFactory(dir, { harness: 'agy', security: false });
    const policy = fs.readFileSync(path.join(dir, 'factory.policy.yaml'), 'utf8');
    assert.match(policy, /enabled:\s*false/);
    assert.equal(
      fs.existsSync(path.join(dir, '.agents/skills/jidoka-security-guard/SKILL.md')),
      false
    );

    const val = validateFactory(dir);
    assert.equal(val.ok, true);
  });
});

test('validator rejects Jidoka inspector without read-only mode', () => {
  withTempDir((dir) => {
    generateFactory(dir, { harness: 'agy', security: true });
    const inspectorPath = path.join(dir, '.agents/skills/jidoka-slop-guard/SKILL.md');
    fs.writeFileSync(inspectorPath, '---\nname: jidoka-slop-guard\nmode: read-write\n---\n', 'utf8');

    const val = validateFactory(dir);
    assert.equal(val.ok, false);
    assert.ok(val.errors.some((e) => e.includes('mode: read-only')));
  });
});

test('init --harness agent installs universal multi-agent factory setup', () => {
  withTempDir((dir) => {
    const res = generateFactory(dir, { harness: 'agent', security: true });
    assert.deepEqual(res.harnesses, ['agy', 'claude', 'codex', 'cursor']);
    assert.ok(fs.existsSync(path.join(dir, 'AGENTS.md')));
    assert.ok(fs.existsSync(path.join(dir, '.agents/skills/factory-build/SKILL.md')));
    assert.ok(fs.existsSync(path.join(dir, '.claude/commands/factory-build.md')));
    assert.ok(fs.existsSync(path.join(dir, '.cursor/rules/agy-factory.mdc')));

    const val = validateFactory(dir);
    assert.equal(val.ok, true);
  });
});

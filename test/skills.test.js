import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { REPO_ROOT } from '../src/generator.js';
import { validateSkillsLayout } from '../src/skills-validator.js';

const EXPECTED_SKILLS = [
  'setup-factory',
  'factory-build',
  'factory-retro',
  'jidoka-slop-guard',
  'jidoka-security-guard',
];

function withTempDir(fn) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'agy-skills-test-'));
  try {
    return fn(tmp);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
}

test('repository exposes all 5 agentskills.io skills cleanly', () => {
  const errors = [];
  validateSkillsLayout(REPO_ROOT, errors);
  assert.deepEqual(errors, []);
  for (const name of EXPECTED_SKILLS) {
    assert.ok(fs.existsSync(path.join(REPO_ROOT, 'skills', name, 'SKILL.md')));
    assert.ok(fs.existsSync(path.join(REPO_ROOT, 'skills', name, 'agents', 'openai.yaml')));
  }
});

test('claude-plugin manifests are valid JSON and list all 5 skills', () => {
  const plugin = JSON.parse(fs.readFileSync(path.join(REPO_ROOT, '.claude-plugin', 'plugin.json'), 'utf8'));
  const marketplace = JSON.parse(fs.readFileSync(path.join(REPO_ROOT, '.claude-plugin', 'marketplace.json'), 'utf8'));
  assert.equal(plugin.name, 'agy-factory');
  assert.equal(marketplace.name, 'agy-factory');
  for (const name of EXPECTED_SKILLS) {
    assert.ok(plugin.skills.includes(`./skills/${name}`));
  }
});

test('validateSkillsLayout flags mismatched name and missing description', () => {
  withTempDir((dir) => {
    const badDir = path.join(dir, 'skills', 'bad-skill');
    fs.mkdirSync(badDir, { recursive: true });
    fs.writeFileSync(path.join(badDir, 'SKILL.md'), '---\nname: wrong-name\n---\n# Bad\n', 'utf8');
    const errors = [];
    validateSkillsLayout(dir, errors);
    assert.ok(errors.some((e) => e.includes('must match folder')));
    assert.ok(errors.some((e) => e.includes('non-empty description')));
  });
});

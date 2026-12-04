import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { setupFactory, updateFactory } from '../src/lifecycle.js';

function withTempDir(fn) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'agy-lifecycle-test-'));
  try {
    return fn(tmp);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
}

test('setupFactory creates AGENTS.md, ABOUT.md, README.md, and setup-factory skill', () => {
  withTempDir((dir) => {
    const res = setupFactory(dir, { name: 'demo-app', stack: 'Node.js', harness: 'agy' });
    assert.equal(res.project, 'demo-app');
    assert.ok(fs.existsSync(path.join(dir, 'ABOUT.md')));
    assert.ok(fs.existsSync(path.join(dir, 'README.md')));
    assert.ok(fs.existsSync(path.join(dir, '.agents/skills/setup-factory/SKILL.md')));
    const agents = fs.readFileSync(path.join(dir, 'AGENTS.md'), 'utf8');
    assert.match(agents, /ABOUT\.md/);
    assert.match(agents, /README\.md/);
  });
});

test('updateFactory refreshes managed skills without overwriting ABOUT.md or AGENTS.md', () => {
  withTempDir((dir) => {
    setupFactory(dir, { name: 'demo-app', stack: 'Node.js', harness: 'agy' });
    const aboutPath = path.join(dir, 'ABOUT.md');
    const agentsPath = path.join(dir, 'AGENTS.md');
    fs.writeFileSync(aboutPath, '# Custom ABOUT\n', 'utf8');
    fs.writeFileSync(agentsPath, '# Custom AGENTS\n', 'utf8');

    const check = updateFactory(dir, { check: true });
    assert.equal(check.outdated, false);

    const res = updateFactory(dir);
    assert.ok(res.updated.includes('.agents/skills/setup-factory/SKILL.md'));
    assert.equal(fs.readFileSync(aboutPath, 'utf8'), '# Custom ABOUT\n');
    assert.equal(fs.readFileSync(agentsPath, 'utf8'), '# Custom AGENTS\n');
  });
});

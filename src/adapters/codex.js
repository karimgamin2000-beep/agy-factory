import fs from 'node:fs';
import path from 'node:path';

function readCore(coreDir, relPath) {
  return fs.readFileSync(path.join(coreDir, relPath), 'utf8');
}

export function generateCodexFiles(coreDir, options) {
  const files = new Map();

  files.set('.codex/skills/factory-build/SKILL.md', readCore(coreDir, 'plugins/factory-build.md'));
  files.set('.codex/skills/factory-retro/SKILL.md', readCore(coreDir, 'plugins/factory-retro.md'));
  files.set('.codex/skills/setup-factory/SKILL.md', readCore(coreDir, 'plugins/setup-factory.md'));
  files.set(
    '.codex/skills/jidoka-slop-guard/SKILL.md',
    readCore(coreDir, 'inspectors/jidoka-slop-guard.md')
  );
  if (options.security) {
    files.set(
      '.codex/skills/jidoka-security-guard/SKILL.md',
      readCore(coreDir, 'inspectors/jidoka-security-guard.md')
    );
  }

  return files;
}

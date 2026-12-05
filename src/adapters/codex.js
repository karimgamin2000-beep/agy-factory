import fs from 'node:fs';
import path from 'node:path';

function readSkill(skillsDir, name) {
  return fs.readFileSync(path.join(skillsDir, name, 'SKILL.md'), 'utf8');
}

export function generateCodexFiles(skillsDir, options) {
  const files = new Map();

  files.set('.codex/skills/factory-build/SKILL.md', readSkill(skillsDir, 'factory-build'));
  files.set('.codex/skills/factory-retro/SKILL.md', readSkill(skillsDir, 'factory-retro'));
  files.set('.codex/skills/setup-factory/SKILL.md', readSkill(skillsDir, 'setup-factory'));
  files.set('.codex/skills/jidoka-slop-guard/SKILL.md', readSkill(skillsDir, 'jidoka-slop-guard'));
  if (options.security) {
    files.set('.codex/skills/jidoka-security-guard/SKILL.md', readSkill(skillsDir, 'jidoka-security-guard'));
  }

  return files;
}

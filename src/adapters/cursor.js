import fs from 'node:fs';
import path from 'node:path';

function readSkill(skillsDir, name) {
  return fs.readFileSync(path.join(skillsDir, name, 'SKILL.md'), 'utf8');
}

function readBuildRef(skillsDir, filename) {
  return fs.readFileSync(path.join(skillsDir, 'factory-build', 'references', filename), 'utf8');
}

export function generateCursorFiles(skillsDir, options) {
  const files = new Map();

  const buildLine = readBuildRef(skillsDir, 'build-line.md');
  const slopGuard = readSkill(skillsDir, 'jidoka-slop-guard');

  files.set(
    '.cursor/rules/agy-factory.mdc',
    `---\ndescription: agy-factory Build Line (No AI Slop)\nglobs:\nalwaysApply: true\n---\n\n${buildLine.trim()}\n`
  );

  files.set(
    '.cursor/rules/jidoka-slop-guard.mdc',
    `---\ndescription: Jidoka Slop Guard (minimal diffs, zero dead code, execution proof)\nglobs:\nalwaysApply: true\n---\n\n${slopGuard.trim()}\n`
  );

  if (options.security) {
    const secGuard = readSkill(skillsDir, 'jidoka-security-guard');
    files.set(
      '.cursor/rules/jidoka-security-guard.mdc',
      `---\ndescription: Jidoka Security Guard (REVIEW.md + ShellPlan/Canary)\nglobs:\nalwaysApply: true\n---\n\n${secGuard.trim()}\n`
    );
  }

  return files;
}

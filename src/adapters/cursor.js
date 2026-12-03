import fs from 'node:fs';
import path from 'node:path';

function readCore(coreDir, relPath) {
  return fs.readFileSync(path.join(coreDir, relPath), 'utf8');
}

export function generateCursorFiles(coreDir, options) {
  const files = new Map();

  const buildLine = readCore(coreDir, 'lines/build-line.md');
  const slopGuard = readCore(coreDir, 'inspectors/jidoka-slop-guard.md');

  files.set(
    '.cursor/rules/agy-factory.mdc',
    `---\ndescription: agy-factory Build Line (No AI Slop)\nglobs:\nalwaysApply: true\n---\n\n${buildLine.trim()}\n`
  );

  files.set(
    '.cursor/rules/jidoka-slop-guard.mdc',
    `---\ndescription: Jidoka Slop Guard (minimal diffs, zero dead code, execution proof)\nglobs:\nalwaysApply: true\n---\n\n${slopGuard.trim()}\n`
  );

  if (options.security) {
    const secGuard = readCore(coreDir, 'inspectors/jidoka-security-guard.md');
    files.set(
      '.cursor/rules/jidoka-security-guard.mdc',
      `---\ndescription: Jidoka Security Guard (REVIEW.md + ShellPlan/Canary)\nglobs:\nalwaysApply: true\n---\n\n${secGuard.trim()}\n`
    );
  }

  return files;
}

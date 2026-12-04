import fs from 'node:fs';
import path from 'node:path';

function readCore(coreDir, relPath) {
  return fs.readFileSync(path.join(coreDir, relPath), 'utf8');
}

export function generateAgyFiles(coreDir, options) {
  const files = new Map();

  // 1. Main Agent Plugin skill: .agents/skills/factory-build/SKILL.md
  const pluginBody = readCore(coreDir, 'plugins/factory-build.md');
  const buildLineBody = readCore(coreDir, 'lines/build-line.md');
  files.set(
    '.agents/skills/factory-build/SKILL.md',
    `${pluginBody.trim()}\n\n---\n\n## Antigravity (\`agy\`) Orchestration Notes\n- Dispatch \`worker-intake\`, \`worker-architect\`, \`worker-builder\`, and \`worker-verifier\` as isolated subagents.\n- Enforce **read-only** toolsets on \`jidoka-slop-guard\`${options.security ? ' and `jidoka-security-guard`' : ''}.\n- Use \`/learn\` after any friction to refine worker/inspector markdown files.\n\n${buildLineBody.trim()}\n`
  );

  // 1b. Retro plugin skill: .agents/skills/factory-retro/SKILL.md
  files.set(
    '.agents/skills/factory-retro/SKILL.md',
    readCore(coreDir, 'plugins/factory-retro.md')
  );

  // 2. Jidoka Inspectors as read-only skills
  files.set(
    '.agents/skills/jidoka-slop-guard/SKILL.md',
    readCore(coreDir, 'inspectors/jidoka-slop-guard.md')
  );

  if (options.security) {
    files.set(
      '.agents/skills/jidoka-security-guard/SKILL.md',
      readCore(coreDir, 'inspectors/jidoka-security-guard.md')
    );
  }

  // 3. Workers in .agents/workers/
  for (const worker of ['intake.md', 'architect.md', 'builder.md', 'verifier.md']) {
    files.set(`.agents/workers/${worker}`, readCore(coreDir, `workers/${worker}`));
  }

  // 4. Factory Line in .agents/lines/
  files.set('.agents/lines/build-line.md', buildLineBody);

  return files;
}

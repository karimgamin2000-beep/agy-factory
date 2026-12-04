import fs from 'node:fs';
import path from 'node:path';

function readCore(coreDir, relPath) {
  return fs.readFileSync(path.join(coreDir, relPath), 'utf8');
}

function buildFactorySkill(coreDir, options, buildLineBody) {
  const pluginBody = readCore(coreDir, 'plugins/factory-build.md');
  const guards = options.security ? ' and `jidoka-security-guard`' : '';
  return `${pluginBody.trim()}\n\n---\n\n## Antigravity (\`agy\`) Orchestration Notes\n- Dispatch \`worker-intake\`, \`worker-architect\`, \`worker-builder\`, and \`worker-verifier\` as isolated subagents.\n- Enforce **read-only** toolsets on \`jidoka-slop-guard\`${guards}.\n- Use \`/learn\` after any friction to refine worker/inspector markdown files.\n\n${buildLineBody.trim()}\n`;
}

export function generateAgyFiles(coreDir, options) {
  const files = new Map();
  const buildLineBody = readCore(coreDir, 'lines/build-line.md');

  files.set('.agents/skills/factory-build/SKILL.md', buildFactorySkill(coreDir, options, buildLineBody));
  files.set('.agents/skills/factory-retro/SKILL.md', readCore(coreDir, 'plugins/factory-retro.md'));
  files.set('.agents/skills/setup-factory/SKILL.md', readCore(coreDir, 'plugins/setup-factory.md'));
  files.set('.agents/skills/jidoka-slop-guard/SKILL.md', readCore(coreDir, 'inspectors/jidoka-slop-guard.md'));

  if (options.security) {
    files.set('.agents/skills/jidoka-security-guard/SKILL.md', readCore(coreDir, 'inspectors/jidoka-security-guard.md'));
  }
  for (const worker of ['intake.md', 'architect.md', 'builder.md', 'verifier.md']) {
    files.set(`.agents/workers/${worker}`, readCore(coreDir, `workers/${worker}`));
  }
  files.set('.agents/lines/build-line.md', buildLineBody);
  return files;
}

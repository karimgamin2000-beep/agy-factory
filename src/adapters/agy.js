import fs from 'node:fs';
import path from 'node:path';

function readSkill(skillsDir, name) {
  return fs.readFileSync(path.join(skillsDir, name, 'SKILL.md'), 'utf8');
}

function readBuildRef(skillsDir, filename) {
  return fs.readFileSync(path.join(skillsDir, 'factory-build', 'references', filename), 'utf8');
}

function buildFactorySkill(skillsDir, options, buildLineBody) {
  const pluginBody = readSkill(skillsDir, 'factory-build');
  const guards = options.security ? ' and `jidoka-security-guard`' : '';
  return `${pluginBody.trim()}\n\n---\n\n## Antigravity (\`agy\`) Orchestration Notes\n- Dispatch \`worker-intake\`, \`worker-architect\`, \`worker-builder\`, and \`worker-verifier\` as isolated subagents.\n- Enforce **read-only** toolsets on \`jidoka-slop-guard\`${guards}.\n- Use \`/learn\` after any friction to refine worker/inspector markdown files.\n\n${buildLineBody.trim()}\n`;
}

export function generateAgyFiles(skillsDir, options) {
  const files = new Map();
  const buildLineBody = readBuildRef(skillsDir, 'build-line.md');

  files.set('.agents/skills/factory-build/SKILL.md', buildFactorySkill(skillsDir, options, buildLineBody));
  files.set('.agents/skills/factory-retro/SKILL.md', readSkill(skillsDir, 'factory-retro'));
  files.set('.agents/skills/setup-factory/SKILL.md', readSkill(skillsDir, 'setup-factory'));
  files.set('.agents/skills/jidoka-slop-guard/SKILL.md', readSkill(skillsDir, 'jidoka-slop-guard'));

  if (options.security) {
    files.set('.agents/skills/jidoka-security-guard/SKILL.md', readSkill(skillsDir, 'jidoka-security-guard'));
  }
  for (const worker of ['intake', 'architect', 'builder', 'verifier']) {
    files.set(`.agents/workers/${worker}.md`, readBuildRef(skillsDir, `worker-${worker}.md`));
  }
  files.set('.agents/lines/build-line.md', buildLineBody);
  return files;
}

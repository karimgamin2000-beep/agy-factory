import fs from 'node:fs';
import path from 'node:path';

function readSkill(skillsDir, name) {
  return fs.readFileSync(path.join(skillsDir, name, 'SKILL.md'), 'utf8');
}

function readBuildRef(skillsDir, filename) {
  return fs.readFileSync(path.join(skillsDir, 'factory-build', 'references', filename), 'utf8');
}

function buildClaudeMd(options) {
  const sec = options.security ? ' and ShellPlan/Canary security rules' : '';
  return `# CLAUDE.md — agy-factory\n\n> Mantra: **Build a software factory that doesn't produce AI Slop.**\n\n## Immutable Rules (Never Relaxed by Agents or \`/factory-retro\`)\n- Zero emojis in code, comments, commits, PRs, or docs.\n- Minimal code: <= 30 lines/function, <= 200 lines/file (indicative); delete rather than add.\n- Never modify factory files (\`CLAUDE.md\`, \`.claude/\`, \`AGENTS.md\`, \`REVIEW.md\`, \`factory.policy.yaml\`) during \`/factory-build\`.\n- No code without an approved \`.factory-plan.md\`.\n\n## Pipeline\n- \`/setup-factory\` (\`.claude/commands/setup-factory.md\`): initialize \`AGENTS.md\` and \`ABOUT.md\`.\n- \`/factory-build\` (\`.claude/commands/factory-build.md\`): \`branch -> brief -> plan -> code -> test/jidoka -> PR\`.\n- \`/factory-retro\` (\`.claude/commands/factory-retro.md\`): audit recent PRs and propose factory improvements.\n- Follow \`REVIEW.md\` risk-tiered controls${sec}.\n- Subagents in \`.claude/agents/\` with \`mode: read-only\` must never modify files.\n`;
}

export function generateClaudeFiles(skillsDir, options) {
  const files = new Map();
  files.set('.claude/commands/factory-build.md', readSkill(skillsDir, 'factory-build'));
  files.set('.claude/commands/factory-retro.md', readSkill(skillsDir, 'factory-retro'));
  files.set('.claude/commands/setup-factory.md', readSkill(skillsDir, 'setup-factory'));

  for (const worker of ['intake', 'architect', 'builder', 'verifier']) {
    files.set(`.claude/agents/worker-${worker}.md`, readBuildRef(skillsDir, `worker-${worker}.md`));
  }
  files.set('.claude/agents/jidoka-slop-guard.md', readSkill(skillsDir, 'jidoka-slop-guard'));
  if (options.security) {
    files.set('.claude/agents/jidoka-security-guard.md', readSkill(skillsDir, 'jidoka-security-guard'));
  }
  files.set('CLAUDE.md', buildClaudeMd(options));
  return files;
}

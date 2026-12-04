import fs from 'node:fs';
import path from 'node:path';

function readCore(coreDir, relPath) {
  return fs.readFileSync(path.join(coreDir, relPath), 'utf8');
}

function buildClaudeMd(options) {
  const sec = options.security ? ' and ShellPlan/Canary security rules' : '';
  return `# CLAUDE.md — agy-factory\n\n> Mantra: **Build a software factory that doesn't produce AI Slop.**\n\n## Immutable Rules (Never Relaxed by Agents or \`/factory-retro\`)\n- Zero emojis in code, comments, commits, PRs, or docs.\n- Minimal code: <= 30 lines/function, <= 200 lines/file (indicative); delete rather than add.\n- Never modify factory files (\`CLAUDE.md\`, \`.claude/\`, \`AGENTS.md\`, \`REVIEW.md\`, \`factory.policy.yaml\`) during \`/factory-build\`.\n- No code without an approved \`.factory-plan.md\`.\n\n## Pipeline\n- \`/setup-factory\` (\`.claude/commands/setup-factory.md\`): initialize \`AGENTS.md\` and \`ABOUT.md\`.\n- \`/factory-build\` (\`.claude/commands/factory-build.md\`): \`branch -> brief -> plan -> code -> test/jidoka -> PR\`.\n- \`/factory-retro\` (\`.claude/commands/factory-retro.md\`): audit recent PRs and propose factory improvements.\n- Follow \`REVIEW.md\` risk-tiered controls${sec}.\n- Subagents in \`.claude/agents/\` with \`mode: read-only\` must never modify files.\n`;
}

export function generateClaudeFiles(coreDir, options) {
  const files = new Map();
  files.set('.claude/commands/factory-build.md', readCore(coreDir, 'plugins/factory-build.md'));
  files.set('.claude/commands/factory-retro.md', readCore(coreDir, 'plugins/factory-retro.md'));
  files.set('.claude/commands/setup-factory.md', readCore(coreDir, 'plugins/setup-factory.md'));

  for (const worker of ['intake.md', 'architect.md', 'builder.md', 'verifier.md']) {
    files.set(`.claude/agents/worker-${worker}`, readCore(coreDir, `workers/${worker}`));
  }
  files.set('.claude/agents/jidoka-slop-guard.md', readCore(coreDir, 'inspectors/jidoka-slop-guard.md'));
  if (options.security) {
    files.set('.claude/agents/jidoka-security-guard.md', readCore(coreDir, 'inspectors/jidoka-security-guard.md'));
  }
  files.set('CLAUDE.md', buildClaudeMd(options));
  return files;
}

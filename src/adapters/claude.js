import fs from 'node:fs';
import path from 'node:path';

function readCore(coreDir, relPath) {
  return fs.readFileSync(path.join(coreDir, relPath), 'utf8');
}

export function generateClaudeFiles(coreDir, options) {
  const files = new Map();

  // 1. Slash command: .claude/commands/factory-build.md
  files.set('.claude/commands/factory-build.md', readCore(coreDir, 'plugins/factory-build.md'));

  // 2. Subagents in .claude/agents/
  for (const worker of ['intake.md', 'architect.md', 'builder.md', 'verifier.md']) {
    files.set(`.claude/agents/worker-${worker}`, readCore(coreDir, `workers/${worker}`));
  }
  files.set(
    '.claude/agents/jidoka-slop-guard.md',
    readCore(coreDir, 'inspectors/jidoka-slop-guard.md')
  );
  if (options.security) {
    files.set(
      '.claude/agents/jidoka-security-guard.md',
      readCore(coreDir, 'inspectors/jidoka-security-guard.md')
    );
  }

  // 3. CLAUDE.md
  files.set(
    'CLAUDE.md',
    `# CLAUDE.md — agy-factory\n\n> Mantra: **Build a software factory that doesn't produce AI Slop.**\n\n## Pipeline\nRun \`/factory-build\` (defined in \`.claude/commands/factory-build.md\`) to execute the 5-stage Build Line:\n\`brief -> plan -> code -> test -> deploy\`.\n\n## Rules\n- Keep diffs minimal; zero dead code and zero unused dependencies.\n- Always run real tests/builds before reporting completion.\n- Follow \`REVIEW.md\` risk-tiered controls${options.security ? ' and ShellPlan/Canary security rules' : ''}.\n- Subagents in \`.claude/agents/\` with \`mode: read-only\` must never modify files.\n`
  );

  return files;
}

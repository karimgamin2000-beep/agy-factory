import fs from 'node:fs';
import path from 'node:path';

const SKILL_NAME_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function parseFrontmatter(content) {
  const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return null;
  const fields = {};
  for (const line of match[1].split(/\r?\n/)) {
    const kv = line.match(/^([A-Za-z0-9_-]+):\s*(.+)$/);
    if (!kv) continue;
    fields[kv[1]] = kv[2].trim().replace(/^["']|["']$/g, '');
  }
  return fields;
}

function validateSkillDir(skillsDir, dirName, errors) {
  const skillDir = path.join(skillsDir, dirName);
  const skillMd = path.join(skillDir, 'SKILL.md');
  if (!fs.existsSync(skillMd)) {
    errors.push(`Skill "${dirName}" is missing SKILL.md`);
    return;
  }
  const fm = parseFrontmatter(fs.readFileSync(skillMd, 'utf8'));
  if (!fm) {
    errors.push(`Skill "${dirName}/SKILL.md" is missing YAML frontmatter`);
    return;
  }
  if (fm.name !== dirName || !SKILL_NAME_RE.test(fm.name) || fm.name.length > 64) {
    errors.push(`Skill "${dirName}" frontmatter name "${fm.name || ''}" must match folder (<= 64 kebab-case chars)`);
  }
  if (!fm.description || fm.description.length > 1024) {
    errors.push(`Skill "${dirName}" must declare a non-empty description (<= 1024 chars)`);
  }
  if (!fs.existsSync(path.join(skillDir, 'agents', 'openai.yaml'))) {
    errors.push(`Skill "${dirName}" is missing agents/openai.yaml`);
  }
}

function validatePluginManifest(targetDir, errors) {
  const manifestPath = path.join(targetDir, '.claude-plugin', 'plugin.json');
  if (!fs.existsSync(manifestPath)) return;
  try {
    const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
    const entries = Array.isArray(manifest.skills) ? manifest.skills : [];
    for (const rel of entries) {
      if (!fs.existsSync(path.join(targetDir, rel, 'SKILL.md'))) {
        errors.push(`.claude-plugin/plugin.json references missing skill "${rel}"`);
      }
    }
  } catch (err) {
    errors.push(`Invalid .claude-plugin/plugin.json: ${err.message}`);
  }
}

export function validateSkillsLayout(targetDir, errors) {
  const skillsDir = path.join(targetDir, 'skills');
  if (fs.existsSync(skillsDir)) {
    for (const entry of fs.readdirSync(skillsDir, { withFileTypes: true })) {
      if (entry.isDirectory()) validateSkillDir(skillsDir, entry.name, errors);
    }
  }
  validatePluginManifest(targetDir, errors);
}

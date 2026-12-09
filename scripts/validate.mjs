// Static validation of the package, with no dependency: run by CI and before each release.
import { existsSync, readFileSync } from 'node:fs';

const errors = [];
const check = (ok, message) => {
  if (!ok) errors.push(message);
};
const read = (file) => {
  if (!existsSync(file)) {
    errors.push(`${file}: missing file`);
    return '';
  }
  return readFileSync(file, 'utf8');
};
const frontmatter = (text) => /^---\n([\s\S]*?)\n---\n/.exec(text)?.[1] ?? '';

const manifest = read('apm.yml');
const version = /^version: (\S+)$/m.exec(manifest)?.[1];
check(/^name: agenteca$/m.test(manifest), 'apm.yml: name must be "agenteca"');
check(/^\d+\.\d+\.\d+$/.test(version ?? ''), 'apm.yml: version must be x.y.z');
check(/^targets: \[opencode\]$/m.test(manifest), 'apm.yml: targets must be [opencode]');
// The MCP server is pinned to the version of this package, released together.
check(manifest.includes(`"@agenteca/mcp@${version}"`), `apm.yml: @agenteca/mcp must be pinned to ${version}`);

const skill = frontmatter(read('.apm/skills/hub/SKILL.md'));
check(/^name: hub$/m.test(skill), 'skills/hub: name must be "hub"');
check(/^description: .{40,}$/m.test(skill), 'skills/hub: description missing or too short');

const command = read('.apm/prompts/hub.prompt.md');
check(/^description: .+$/m.test(frontmatter(command)), 'prompts/hub: description missing');
check(command.includes('$ARGUMENTS'), 'prompts/hub: $ARGUMENTS missing');

const changelog = read('CHANGELOG.md');
check(changelog.includes(`## [${version}]`) || changelog.includes('## [Unreleased]'), `CHANGELOG.md: no entry for ${version}`);

if (errors.length > 0) {
  console.error(errors.map((e) => `✗ ${e}`).join('\n'));
  process.exit(1);
}
console.log(`✓ agenteca ${version} for OpenCode`);

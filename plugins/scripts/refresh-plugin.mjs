import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const plugin = fileURLToPath(new URL('../', import.meta.url));
const repo = join(plugin, '..');
const run = (cmd, args, cwd = plugin) => execFileSync(cmd, args, { cwd, stdio: 'inherit' });
const read = name => JSON.parse(readFileSync(join(plugin, name), 'utf8'));
const write = (name, data) => writeFileSync(join(plugin, name), JSON.stringify(data, null, 2) + '\n');
const pkg = read('package.json');
const manifests = ['.codex-plugin/plugin.json', '.claude-plugin/plugin.json', '.antigravity-plugin/plugin.json'];
for (const path of ['../.agents/plugins/marketplace.json', '../.claude-plugin/marketplace.json']) {
  const market = read(path);
  if (market.plugins[0].name !== pkg.name || market.name !== pkg.name) throw new Error('Inconsistent marketplace ' + path);
}
// A standalone marketplace checkout already ships with the last synced manual.
if (existsSync(join(repo, '../RedactdPro/DOC.md'))) run(process.execPath, ['scripts/sync-docs.mjs']);
const version = pkg.version.split('+')[0] + '+build.' + new Date().toISOString().replace(/\D/g, '').slice(0, 14);
for (const path of manifests) {
  const manifest = read(path);
  if (manifest.name !== pkg.name) throw new Error('Inconsistent plugin name in ' + path);
  write(path, { ...manifest, version });
}
write('package.json', { ...pkg, version });
const lock = read('package-lock.json');
lock.version = lock.packages[''].version = version;
write('package-lock.json', lock);
run('npm', ['test']);
run('codex', ['plugin', 'add', pkg.name + '@' + pkg.name], repo);
const installed = join(homedir(), '.codex', 'plugins', 'cache', pkg.name, pkg.name, version);
run('diff', ['-rq', '-x', 'node_modules', '-x', '.DS_Store', plugin, installed], repo);
console.log('Verified installed Redactd MCP', version);

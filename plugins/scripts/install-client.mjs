import { existsSync, readFileSync, writeFileSync, mkdirSync, cpSync, renameSync, copyFileSync, chmodSync } from 'node:fs';
import { join, dirname, sep } from 'node:path';
import { homedir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { TOOL_DEFINITIONS as canvas } from '../src/tools/index.js';
import { TOOL_DEFINITIONS as loop } from '../src/loop/index.js';

const root = fileURLToPath(new URL('../', import.meta.url));
const home = homedir();
const read = path => JSON.parse(readFileSync(path, 'utf8'));
const { name, version, description } = read(join(root, 'package.json'));
const id = 'redactd-mcp';
if (name !== id) throw new Error('Unexpected package name');
const backup = join(home, '.local', 'share', id, 'backups', String(Date.now()));

function write(file, value) {
  mkdirSync(dirname(file), { recursive: true });
  const temp = file + '.' + process.pid + '.tmp';
  writeFileSync(temp, JSON.stringify(value, null, 2) + '\n', { mode: 0o600, flag: 'wx' });
  renameSync(temp, file);
}

// Each host gets the same self-contained code, including the persona and component files.
// No host needs to know the location of a Git checkout or a shell-specific Node alias.
function installRuntime(destination) {
  mkdirSync(destination, { recursive: true });
  const paths = ['package.json', 'src', 'skills', 'assets', 'personas', 'DESIGN-LOOP-LICENSE.md'];
  for (const dep of ['playwright', 'playwright-core']) {
    if (existsSync(join(root, 'node_modules', dep))) paths.push('node_modules/' + dep);
  }
  for (const entry of paths) {
    cpSync(join(root, entry), join(destination, entry), {
      recursive: true, filter: file => !file.endsWith('.DS_Store')
    });
  }
  return { command: process.execPath, args: [join(destination, 'src', 'index.js')] };
}

function installClaude() {
  const base = process.platform === 'darwin' ? join(home, 'Library', 'Application Support') :
    process.platform === 'win32' ? process.env.APPDATA : process.env.XDG_CONFIG_HOME || join(home, '.config');
  const file = join(base, 'Claude', 'claude_desktop_config.json');
  const config = existsSync(file) ? read(file) : {};
  config.mcpServers ??= {};
  if (typeof config.mcpServers !== 'object' || Array.isArray(config.mcpServers)) {
    throw new Error('Unexpected Claude MCP configuration. Existing configuration left intact.');
  }
  const previous = config.mcpServers[id];
  const dest = join(home, '.local', 'share', id, 'versions', version);
  const entry = installRuntime(dest);
  if (previous && !previous.args?.[0]?.startsWith(join(home, '.local', 'share', id, 'versions') + sep)) {
    throw new Error('An independently configured redactd-mcp server already exists. Check ' + file);
  }
  if (existsSync(file)) {
    mkdirSync(backup, { recursive: true, mode: 0o700 });
    const saved = join(backup, 'claude_desktop_config.json');
    copyFileSync(file, saved);
    chmodSync(saved, 0o600);
    console.log('Saved previous configuration to', saved);
  }
  config.mcpServers[id] = { ...previous, ...entry };
  write(file, config);
  console.log('Updated', file);
}

function installAntigravity() {
  const plugin = join(home, '.gemini', 'config', 'plugins', id);
  const schema = join(home, '.gemini', 'antigravity', 'mcp', id);
  const mcpFile = join(plugin, 'mcp_config.json');
  const config = existsSync(mcpFile) ? read(mcpFile) : { mcpServers: {} };
  const entry = installRuntime(plugin);
  config.mcpServers[id] = { ...config.mcpServers[id], ...entry };
  write(mcpFile, config);
  write(join(plugin, 'plugin.json'), {
    $schema: 'https://antigravity.google/schemas/v1/plugin.json',
    name, version, displayName: 'Redactd MCP', description, homepage: 'https://redactd.xyz',
    author: { name: 'Redactd' }, logo: 'assets/logo.png'
  });
  for (const tool of [...canvas, ...loop]) write(join(schema, tool.name + '.json'), tool);
  writeFileSync(join(schema, 'instructions.md'),
    '# Redactd MCP\n\n' + [...canvas, ...loop].map(t => '- ' + t.name + ' — ' + t.description).join('\n') + '\n');
  console.log('Installed', plugin);
}

switch (process.argv[2]) {
  case 'antigravity': installAntigravity(); break;
  case 'claude': installClaude(); break;
  default: throw new Error('Choose antigravity or claude');
}
console.log('Redactd MCP', version, 'installed. Restart the client to reload its tools.');

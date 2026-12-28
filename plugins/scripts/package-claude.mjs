import { execFileSync } from 'node:child_process';
import { mkdirSync, readdirSync, renameSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const out = join(root, '..', 'dist');
mkdirSync(out, { recursive: true });

// Explicit runtime paths exclude local settings, dependencies and other clients' manifests.
const files = ['.claude-plugin/plugin.json', '.mcp.json', 'package.json', 'DESIGN-LOOP-LICENSE.md'];
function collect(folder) {
  for (const file of readdirSync(join(root, folder), { withFileTypes: true })) {
    if (file.name.startsWith('.') || file.isSymbolicLink()) continue;
    const path = folder + '/' + file.name;
    if (file.isDirectory()) collect(path);
    else if (file.isFile() && /\.(js|json|ts|md|png)$/.test(file.name)) files.push(path);
  }
}
for (const folder of ['src', 'skills', 'assets', 'personas']) collect(folder);
const temp = join(out, 'redactd-mcp-' + process.pid + '.zip');
const dest = join(out, 'redactd-mcp.zip');
execFileSync('zip', ['-qX', temp, ...files.sort()], { cwd: root });
renameSync(temp, dest);
console.log('Claude plugin archive', dest);

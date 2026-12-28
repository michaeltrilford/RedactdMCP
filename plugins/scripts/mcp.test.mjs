import assert from 'node:assert/strict';
import { test } from 'node:test';
import { spawn } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createInterface } from 'node:readline';

const root = fileURLToPath(new URL('../', import.meta.url));
const read = path => JSON.parse(readFileSync(path, 'utf8'));
const pkg = read(join(root, 'package.json'));
const tree = { type: 'Heading', id: 'heading', props: { text: 'Test' }, children: [] };
const pages = [{ fileName: 'sample.json', document: tree }];

// Exercise the actual stdio process, including when the client has a different cwd.
function client(t) {
  const temp = mkdtempSync(join(tmpdir(), 'redactd-mcp-test-'));
  const proc = spawn(process.env.TEST_NODE || process.execPath, [
    process.env.TEST_MCP || join(root, 'src/index.js')
  ], {
    cwd: temp, stdio: ['pipe','pipe','inherit'],
    env: { ...process.env, REDACTD_API_KEY: '', REDACTD_DESIGN_LOOP_CAPTURE_PREVIEWS: 'false' }
  });
  t.after(() => { proc.stdin.end(); proc.kill(); rmSync(temp, { recursive: true, force: true }); });
  const waiting = new Map();
  createInterface({ input: proc.stdout }).on('line', line => {
    const response = JSON.parse(line);
    waiting.get(response.id)(response);
    waiting.delete(response.id);
  });
  let counter = 0;
  function request(method, params = {}) {
    const id = ++counter;
    const reply = new Promise(resolve => waiting.set(id, resolve));
    proc.stdin.write(JSON.stringify({ id, jsonrpc: '2.0', method, params }) + '\n');
    return reply;
  }
  async function call(name, args = {}, expectError = false) {
    const { error, result } = await request('tools/call', { name, arguments: args });
    assert.equal(error, undefined);
    assert.equal(result.isError, expectError, result.content[0].text.slice(0, 160));
    return result;
  }
  return { request, call, temp };
}

test('one server, one version, two toolsets', async t => {
  const { request, call } = client(t);
  const { result } = await request('initialize', { protocolVersion: '2025-06-18' });
  assert.equal(result.protocolVersion, '2025-06-18');
  assert.equal(result.serverInfo.name, pkg.name);
  assert.equal(result.serverInfo.version, pkg.version);
  assert.equal(read(join(root, '.codex-plugin/plugin.json')).version, pkg.version);
  assert.deepEqual((await request('ping')).result, {});
  const { tools } = (await request('tools/list')).result;
  assert.equal(new Set(tools.map(tool => tool.name)).size, 11);
  assert.ok(tools.every(tool => tool.inputSchema.type === 'object'));
  assert.equal((await request('tools/call', { name: 'unknown' })).error.code, -32602);
  await call('get_redactd_context', {}, true);
  await call('create_redactd_recipe', { tree }, true);
});

test('compact component index, individual components and HTML reference', async t => {
  const { call } = client(t);
  const knowledge = args => call('get_redactd_component_knowledge', args);
  const index = await knowledge({});
  assert.ok(index.structuredContent.components.includes('Heading'));
  assert.ok(index.content[0].text.length < 12000);
  const detail = await knowledge({ components: ['Heading'] });
  assert.equal(detail.structuredContent.components[0].tagName, 'mui-heading');
  assert.match((await knowledge({ library: 'html-foundations' })).content[0].text, /HTML Foundations/);
});

test('inline reviews work without a client filesystem and concurrent runs stay independent', async t => {
  const { call, temp } = client(t);
  const args = { outputRoot: temp, initialPages: pages };
  const [a,b] = await Promise.all([
    call('run_design_loop_all', args),
    call('run_design_loop_users', { ...args, explorationDepth: 8 })
  ]);
  assert.notEqual(a.structuredContent.runRoot, b.structuredContent.runRoot);
  assert.equal(a.structuredContent.explorationDepth, 4);
  assert.equal(b.structuredContent.explorationDepth, 8);
  assert.equal(a.structuredContent.context.pages[0].document.props.text, 'Test');
  assert.ok(b.structuredContent.context.personas.every(p => p.type === 'User'));
  assert.match(a.content[0].text, /"pages":/);
  assert.ok(a.content[0].text.includes(a.structuredContent.runRoot));
  await call('run_design_loop', { ...args, projectPath: temp }, true);
});

test('project snapshot, iteration, saved final and reload preserve editable trees', async t => {
  const { call, temp } = client(t);
  writeFileSync(join(temp,'source.json'), JSON.stringify(tree));
  const start = await call('run_design_loop_stakeholders', { projectPath: temp, explorationDepth: 1 });
  const { runRoot, context } = start.structuredContent;
  assert.ok(context.personas.length > 0);
  const persona = context.personas[0];
  const report = { persona: { id: persona.id }, frictionPoints: ['Test fixture'], recommendations: ['Test edit'] };
  await call('write_loop_artifacts', {
    runRoot, capturePreviews: false, critique: { reports: [report], scores: {} },
    iteration: { recommendedLoopNumber: 1, loops: [{ loopNumber: 1, summary: 'Round trip', pages }] }
  });
  await call('save_design_loop_output', { runRoot, finalJson: [tree, tree] });
  const saved = (await call('get_run_outputs', { projectPath: runRoot })).structuredContent;
  assert.equal(saved.final.files.length, 2);
  assert.equal(saved.reports.length, 1);
  assert.equal(saved.loopSummaries.length, 1);
  assert.deepEqual(read(join(runRoot, 'iteration/loop-1/design/sample.json')), tree);
  assert.deepEqual(read(join(runRoot, 'final', saved.final.files[0])), tree);
  assert.deepEqual((await call('prepare_redactd_import', { finalJson: [tree] })).structuredContent.files[0].document, tree);
  const retry = await call('run_design_loop_all', { projectPath: temp });
  assert.equal(retry.structuredContent.context.pages.length, 1);
});

test('local file input, user-selected personas and removal of legacy wrappers', async t => {
  const { call, temp } = client(t);
  const artifactPath = join(temp, 'local.json');
  writeFileSync(artifactPath, JSON.stringify({ type: 'Root', children: [tree] }));
  const { runRoot, context } = (await call('run_design_loop', { artifactPath, personaIds: ['accessibility-hat'] })).structuredContent;
  assert.deepEqual(context.personas.map(p => p.id), ['accessibility-hat']);
  assert.equal(read(join(runRoot, 'critique/design/local.json')).children[0].type, 'Heading');
  await call('save_design_loop_output', { runRoot, finalJson: [{ type: '_Canvas' }] }, true);
});

test('all plugin manifests expose the same release and resolve the shared entry point', () => {
  for (const path of ['.codex-plugin/plugin.json', '.claude-plugin/plugin.json', '.antigravity-plugin/plugin.json']) {
    const manifest = read(join(root, path));
    assert.equal(manifest.name, pkg.name);
    assert.equal(manifest.version, pkg.version);
    assert.equal(manifest.displayName ?? manifest.interface?.displayName, 'Redactd MCP');
    const icon = manifest.icon ?? manifest.logo ?? manifest.interface?.logo;
    assert.equal(join(root, icon), join(root, 'assets/logo.png'));
    assert.ok(readFileSync(join(root, icon)).length > 0);
  }
  for (const path of ['.agents/plugins/marketplace.json', '.claude-plugin/marketplace.json']) {
    const market = read(join(root, '..', path));
    assert.equal(market.name, pkg.name);
    assert.equal(market.plugins[0].name, pkg.name);
    const source = market.plugins[0].source;
    assert.equal(source.path ?? source, './plugins');
  }
  const codexFile = read(join(root, '.codex-plugin/plugin.json')).mcpServers;
  for (const [file, prefix] of [[codexFile, '.'], ['.mcp.json', '${CLAUDE_PLUGIN_ROOT}'], ['mcp_config.json', '${PLUGIN_ROOT}']]) {
    const { mcpServers } = read(join(root, file));
    assert.deepEqual(Object.keys(mcpServers), [pkg.name]);
    assert.equal(mcpServers[pkg.name].command, 'node');
    assert.deepEqual(mcpServers[pkg.name].args, [prefix + '/src/index.js']);
  }
});

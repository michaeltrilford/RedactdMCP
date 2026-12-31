import assert from 'node:assert/strict';
import { canvasApiKey } from '../src/tools/canvas-auth.js';
import { callTool } from '../src/tools/handlers.js';
import { createServer } from 'node:http';
import { once } from 'node:events';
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
function client(t, env = {}) {
  const temp = mkdtempSync(join(tmpdir(), 'redactd-mcp-test-'));
  const proc = spawn(process.env.TEST_NODE || process.execPath, [
    process.env.TEST_MCP || join(root, 'src/index.js')
  ], {
    cwd: temp, stdio: ['pipe','pipe','inherit'],
    env: { ...process.env, REDACTD_API_KEY: '', REDACTD_KEYCHAIN: '0', REDACTD_DESIGN_LOOP_CAPTURE_PREVIEWS: 'false', ...env }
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

test('one server and one version for Docs, Canvas and Design Loop', async t => {
  const { request, call } = client(t);
  const { result } = await request('initialize', { protocolVersion: '2025-06-18' });
  assert.equal(result.protocolVersion, '2025-06-18');
  assert.equal(result.serverInfo.name, pkg.name);
  assert.match(result.instructions, /get_redactd_context first, then create_redactd_recipe/);
  assert.equal(result.serverInfo.version, pkg.version);
  assert.equal(read(join(root, '.codex-plugin/plugin.json')).version, pkg.version);
  assert.deepEqual((await request('ping')).result, {});
  const { tools } = (await request('tools/list')).result;
  assert.equal(new Set(tools.map(tool => tool.name)).size, 13);
  assert.ok(tools.every(tool => tool.inputSchema.type === 'object'));
  assert.equal((await request('tools/call', { name: 'unknown' })).error.code, -32602);
  for (const name of ['get_redactd_context', 'create_redactd_recipe']) {
    const schema = tools.find(tool => tool.name === name).inputSchema;
    assert.equal(schema.properties.apiKey.writeOnly, true);
    const missing = await call(name, name === 'get_redactd_context' ? {} : { tree }, true);
    assert.match(missing.content[0].text, /What’s your Redactd API key.*Profile.*Settings/);
  }
});

test('local discovery and BYO guidance work offline with no key or open canvas', async t => {
  const { request, call } = client(t);
  const { tools } = (await request('tools/list')).result;
  for (const name of ['get_redactd_capabilities', 'get_redactd_knowledge']) {
    const tool = tools.find(t => t.name === name);
    assert.equal(tool.annotations.readOnlyHint, true);
    assert.equal(tool.annotations.openWorldHint, false);
    assert.equal(tool.inputSchema.additionalProperties, false);
    await call(name, { apiKey: 'unwanted' }, true);
  }
  const info = (await call('get_redactd_capabilities')).structuredContent;
  assert.deepEqual(info.availableTools, tools.map(tool => tool.name));
  assert.deepEqual(info.canvas.libraries, ['muibook', 'html-foundations']);
  const lookup = async args => (await call(info.knowledge.tool, args)).structuredContent;
  const { overview, setup, hosting } = info.bringYourOwn.topics;
  assert.ok((await lookup({})).topics.some(t => t.id === overview));
  for (const query of ['BYO', 'Bring your own design system', 'my own Web Components', 'How do I use my own library?']) {
    const found = (await lookup({ query })).topics.map(s => s.id);
    assert.deepEqual(found.slice(0, 3), [overview, setup, hosting]);
  }
  for (const query of ['hosting', 'CDN', 'How do I host my design system?']) {
    assert.equal((await lookup({ query })).topics[0].id, hosting);
  }
  for (const topic of Object.values(info.bringYourOwn.topics)) {
    const article = await lookup({ topic });
    assert.equal(article.url, 'https://redactd.xyz/docs#' + topic);
    assert.ok(article.content.length > 0);
  }
  for (const query of ['renderer.json', 'components.json', 'React']) {
    assert.equal((await lookup({ query })).topics[0].id, query.toLowerCase().split('.')[0]);
  }
  const guide = (await lookup({ topic: setup })).content;
  assert.match(guide, /renderer[.]json/);
  assert.match(guide, /components[.]json/);
  assert.match(guide, /Ask before publishing/);
  assert.doesNotMatch(guide, /-- space-|^### Workspaces/m);
  assert.match((await lookup({ topic: hosting })).content, /public HTTPS/);
});

test('Docs lookup limits output, supports offsets and rejects invalid arguments', async t => {
  const { call } = client(t);
  const docs = (args, fail) => call('get_redactd_knowledge', args, fail);
  const topic = 'configuration-reference';
  const first = await docs({ topic });
  assert.deepEqual(JSON.parse(first.content[0].text), first.structuredContent);
  assert.equal(first.structuredContent.content.length, 6000);
  assert.equal(first.structuredContent.nextOffset, 6000);
  const next = await docs({ topic, offset: first.structuredContent.nextOffset });
  assert.notEqual(next.structuredContent.content, first.structuredContent.content);
  const found = (await docs({ query: 'component' })).structuredContent;
  assert.ok(found.topics.length > 1 && found.topics.length <= 40);
  assert.deepEqual((await docs({ query: 'component', offset: 1 })).structuredContent.topics[0], found.topics[1]);
  for (const input of [{ topic: '../private' }, { topic, query: 'BYO' }, { offset: -1 }, { offset: 0.5 },
    { offset: '1' }, { topic: 7 }, { query: 'x'.repeat(101) }]) await docs(input, true);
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

test('Keychain is read on demand only for built-in macOS endpoints, with environment priority', async () => {
  const official = 'https://redactd.xyz/.netlify/functions/redactd-context';
  let calls = 0;
  const options = {
    platform: 'darwin', env: {},
    execute: async (file, args) => {
      calls++;
      assert.equal(file, '/usr/bin/security');
      assert.deepEqual(args, ['find-generic-password', '-s', 'redactd-mcp', '-a', 'REDACTD_API_KEY', '-w']);
      return { stdout: 'saved-key\n' };
    }
  };
  assert.equal(await canvasApiKey(official, official, options), 'saved-key');
  assert.equal(await canvasApiKey(official, official, { ...options, env: { REDACTD_API_KEY: 'Bearer explicit' } }), 'explicit');
  await assert.rejects(canvasApiKey('http://localhost/test', official, options), /Missing REDACTD_API_KEY/);
  await assert.rejects(canvasApiKey(official, official, { ...options, platform: 'linux' }), /What’s your Redactd API key/);
  await assert.rejects(canvasApiKey(official, official, { ...options, env: { REDACTD_KEYCHAIN: '0' } }), /What’s your Redactd API key/);
  assert.equal(calls, 1);
  const denied = async () => { throw new Error('private diagnostic'); };
  await assert.rejects(canvasApiKey(official, official, { ...options, execute: denied }),
    error => /could not read/.test(error.message) && !error.message.includes('private diagnostic'));
});

test('direct MCP delivery checks context and queues one tree without claiming a render', async t => {
  const requests = [];
  const server = createServer(async (req, res) => {
    let text = '';
    for await (const chunk of req) text += chunk;
    requests.push([req.method, req.url, req.headers.authorization, text && JSON.parse(text)]);
    res.setHeader('content-type', 'application/json');
    res.end(JSON.stringify(req.url === '/context'
      ? { ok: true, supported: true, library: 'muibook' }
      : { ok: true, command_id: 'test', message: 'Done. I added the requested UI.', canvas_url: 'https://redactd.xyz/canvas?command=test' }));
  });
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  t.after(() => server.close());
  const base = 'http://127.0.0.1:' + server.address().port;
  const { call } = client(t, {
    REDACTD_API_KEY: 'fake-test-key',
    REDACTD_CONTEXT_ENDPOINT: base + '/context',
    REDACTD_RECIPES_ENDPOINT: base + '/create'
  });
  const { library } = (await call('get_redactd_context')).structuredContent;
  const result = await call('create_redactd_recipe', { tree, library });
  assert.deepEqual(requests, [
    ['GET', '/context', 'Bearer fake-test-key', ''],
    ['POST', '/create', 'Bearer fake-test-key', { tree, open_canvas: true, library: 'muibook' }]
  ]);
  assert.match(result.content[0].text, /Queued for your Redactd canvas/);
  assert.ok(result.content[0].text.includes(result.structuredContent.canvas_url));
  assert.doesNotMatch(JSON.stringify(result), /fake-test-key|I added/);
});

test('a supplied key works on both Canvas calls without appearing in designs or results', async t => {
  const apiKey = 'example-for-test-only';
  const headers = [];
  t.mock.method(globalThis, 'fetch', async (url, options) => {
    assert.equal(new URL(url).origin, 'https://redactd.xyz');
    assert.equal(options.redirect, 'error');
    headers.push(options.headers.authorization);
    if (options.body) assert.deepEqual(JSON.parse(options.body), { tree, open_canvas: true, library: 'muibook' });
    return Response.json(options.method === 'GET'
      ? { ok: true, library: 'muibook', supported: true }
      : { ok: true, command_id: 'queued', canvas_url: 'https://redactd.xyz/canvas?command=queued' });
  });
  const context = await callTool('get_redactd_context', { apiKey });
  const delivery = await callTool('create_redactd_recipe', { tree, library: context.data.library, apiKey });
  assert.deepEqual(headers, ['Bearer ' + apiKey, 'Bearer ' + apiKey]);
  assert.ok(!JSON.stringify({ context, delivery }).includes(apiKey));
  await assert.rejects(canvasApiKey('http://localhost', 'https://redactd.xyz', { apiKey }), /built-in/);
});

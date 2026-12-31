import { capabilities, knowledge } from './docs.js';
import { canvasApiKey, keyPrompt } from './canvas-auth.js';
import { readFile } from 'node:fs/promises';
import { randomUUID } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const DEFAULT_ENDPOINT = 'https://redactd.xyz/.netlify/functions/recipes-create';
const DEFAULT_CONTEXT_ENDPOINT = 'https://redactd.xyz/.netlify/functions/redactd-context';
const PLUGIN_ROOT = dirname(dirname(dirname(fileURLToPath(import.meta.url))));
const KNOWLEDGE_DIR = join(PLUGIN_ROOT, 'assets', 'muibook-knowledge');

let cachedKnowledge = null;

async function readJson(path) {
  return JSON.parse(await readFile(path, 'utf8'));
}

async function readText(path) {
  return readFile(path, 'utf8');
}

function extractStringRaw(value) {
  const match = value.match(/(?:String\.raw|export const rules = )`([\s\S]*)`/);
  return match ? match[1] : value;
}

async function readKnowledge() {
  if (cachedKnowledge) return cachedKnowledge;

  const [customElements, dynamicAttrs, rulesSource, compositionsSource, designSystem] =
    await Promise.all([
      readJson(join(KNOWLEDGE_DIR, 'custom-elements.json')),
      readJson(join(KNOWLEDGE_DIR, 'dynamic-attrs.json')),
      readText(join(KNOWLEDGE_DIR, 'json-rules.ts')),
      readText(join(KNOWLEDGE_DIR, 'compositions.ts')),
      readText(join(KNOWLEDGE_DIR, 'DESIGN.md'))
    ]);

  cachedKnowledge = {
    source: 'muibook-knowledge',
    customElements,
    dynamicAttrs,
    rules: extractStringRaw(rulesSource),
    sources: {
      compositions: compositionsSource,
      designSystem
    }
  };
  return cachedKnowledge;
}

function normalizeTreeNode(value, path = 'tree') {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    throw new Error(`${path} must be an object.`);
  }

  const type = typeof value.type === 'string' ? value.type.trim() : '';
  if (!type) throw new Error(`${path}.type must be a non-empty string.`);

  const props = value.props && typeof value.props === 'object' && !Array.isArray(value.props)
    ? value.props
    : {};
  const nodeSlot = typeof value.slot === 'string' && value.slot.trim() ? value.slot.trim() : '';
  const normalizedProps = nodeSlot ? { ...props, slot: nodeSlot } : props;

  const rawChildren = value.children === undefined || value.children === null ? [] : value.children;
  if (!Array.isArray(rawChildren)) throw new Error(`${path}.children must be an array when provided.`);

  return {
    id:
      typeof value.id === 'string' && value.id.trim()
        ? value.id.trim()
        : `redactd_${type.toLowerCase()}_${randomUUID().slice(0, 8)}`,
    type,
    props: normalizedProps,
    children: rawChildren.map((child, index) => normalizeTreeNode(child, `${path}.children[${index}]`))
  };
}

function makeKnowledgeSummary(knowledge) {
  const components = [];

  for (const mod of knowledge.customElements.modules || []) {
    for (const decl of mod.declarations || []) {
      if (!decl.customElement || !decl.tagName) continue;

      const type = decl.tagName
        .replace(/^mui-/, '')
        .replace(/-([a-z])/g, (_, char) => char.toUpperCase())
        .replace(/^./, (char) => char.toUpperCase());

      const attributes = (decl.attributes || []).map((attr) => attr.name).filter(Boolean);
      const slots = (decl.slots || []).map((slot) => slot.name || 'default').filter(Boolean);

      components.push({
        type,
        tagName: decl.tagName,
        description: decl.description || '',
        attributes,
        slots
      });
    }
  }

  const compositionNames = Array.from(
    knowledge.sources.compositions.matchAll(/^\s{2}([A-Za-z0-9_]+):\s*\{\s*includeInAgent:/gm),
    (match) => match[1]
  );

  return {
    source: knowledge.source,
    rules: knowledge.rules,
    components,
    exampleNames: compositionNames,
    designSystem: knowledge.sources.designSystem
  };
}

function formatCreateResponse(response) {
  if (!response || typeof response !== 'object') return 'Redactd returned an empty response.';

  if (response.ok === false) {
    return [
      'Redactd did not queue the command.',
      '',
      `Error: ${response.error || 'Unknown error'}`,
      response.request_id ? `Request ID: ${response.request_id}` : null
    ]
      .filter(Boolean)
      .join('\n');
  }

  const lines = [response.message];

  if (response.canvas_url) {
    lines.push('', 'Open it here:', response.canvas_url, '', 'This command will run once, then expire.');
  }

  return lines.join('\n');
}

export async function callTool(name, args = {}) {
  if (name === 'get_redactd_capabilities') return capabilities(args);
  if (name === 'get_redactd_knowledge') return knowledge(args);

  if (name === 'get_redactd_context') {
    const endpoint = process.env.REDACTD_CONTEXT_ENDPOINT || DEFAULT_CONTEXT_ENDPOINT;
    const apiKey = await canvasApiKey(endpoint, DEFAULT_CONTEXT_ENDPOINT, { apiKey: args.apiKey });
    const response = await fetch(endpoint, {
      redirect: 'error',
      method: 'GET',
      headers: { authorization: `Bearer ${apiKey}` }
    });
    if (response.status === 401) throw new Error('Redactd rejected the key. ' + keyPrompt);
    const data = await response.json();
    if (!response.ok && data?.ok !== false) {
      throw new Error('Redactd context request failed (HTTP ' + response.status + ').');
    }
    return { displayText: JSON.stringify(data, null, 2), data };
  }

  if (name === 'get_redactd_component_knowledge') {
    if (args.library === 'html-foundations') {
      const reference = await readText(join(PLUGIN_ROOT, 'skills/redactd-canvas-html/references/html-foundations.md'));
      return { displayText: reference, data: { source: 'html-foundations', reference } };
    }
    const knowledge = await readKnowledge();
    if (args.format === 'full') return knowledge;
    const summary = makeKnowledgeSummary(knowledge);
    if (args.format === 'summary') return summary;
    const visible = summary.components.filter(item => !item.tagName.startsWith('mui-icon-'));
    const requested = new Set((args.components ?? []).map(item => item.toLowerCase()));
    const components = requested.size
      ? summary.components.filter(item => requested.has(item.type.toLowerCase()) || requested.has(item.tagName))
      : visible.map(item => item.type);
    return {
      source: summary.source,
      components,
      rules: summary.rules.split('\n').slice(0, 27).join('\n'),
      exampleNames: summary.exampleNames,
      guidance: 'Pass components as a list of names for attributes and slots. Use summary or full only if needed.'
    };
  }

  if (name === 'create_redactd_recipe') {
    const endpoint = process.env.REDACTD_RECIPES_ENDPOINT || DEFAULT_ENDPOINT;
    const apiKey = await canvasApiKey(endpoint, DEFAULT_ENDPOINT, { apiKey: args.apiKey });
    const tree = normalizeTreeNode(args.tree);
    const openCanvas = args.open_canvas === undefined ? true : Boolean(args.open_canvas);

    const response = await fetch(endpoint, {
      redirect: 'error',
      method: 'POST',
      headers: {
        authorization: `Bearer ${apiKey}`,
        'content-type': 'application/json'
      },
      body: JSON.stringify({
        tree,
        open_canvas: openCanvas,
        ...(args.library === 'muibook' || args.library === 'html-foundations'
          ? { library: args.library }
          : {})
      })
    });

    let data;
    try {
      data = await response.json();
    } catch {
      throw new Error(`Redactd returned a non-JSON response (HTTP ${response.status}).`);
    }

    if (!response.ok && data?.ok !== false) {
      throw new Error(`Redactd request failed with HTTP ${response.status}.`);
    }

    if (data?.ok === true) {
      if (!data.command_id) throw new Error('Redactd did not confirm a command ID. Check the canvas before retrying.');
      // The API acknowledges enqueueing. Only the canvas knows when it has applied the command.
      data.message = 'Queued for your Redactd canvas. The open canvas can now apply this command.';
    } else if (data?.ok !== false) {
      throw new Error('Redactd did not confirm delivery. Check the canvas before retrying.');
    }
    return {
      displayText: formatCreateResponse(data),
      data
    };
  }

  throw new Error(`Unknown tool: ${name}`);
}

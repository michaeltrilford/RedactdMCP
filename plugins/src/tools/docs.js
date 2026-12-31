import { readFile } from 'node:fs/promises';
import { TOOL_DEFINITIONS as canvas } from './definitions.js';
import { TOOL_DEFINITIONS as loop } from '../loop/definitions.js';

const manual = new URL('../../assets/redactd-docs.md', import.meta.url);
const base = 'https://redactd.xyz/docs#';
const setup = 'connect-your-design-system-with-ai';
const hosting = 'hosted-resources';
const overview = 'bring-your-own-system';

export function capabilities(args) {
  if (Object.keys(args).length) throw Error('Call get_redactd_capabilities without arguments.');
  return {
    service: 'Redactd',
    surface: 'local-mcp',
    purpose: 'Design with Web Components or HTML, connect your own design system and review layouts.',
    availableTools: [...canvas, ...loop].map(tool => tool.name),
    knowledge: {
      tool: 'get_redactd_knowledge',
      guidance: 'No key required. Browse the bundled Docs with no arguments, search by query or read a topic. Pass nextOffset as offset to continue.'
    },
    bringYourOwn: {
      guide: base + overview,
      topics: { overview, setup, hosting, frameworks: 'frameworks', configuration: 'configuration-reference' },
      start: 'In Workspaces, start with one component. Use renderer.json for tag mapping and hosted assets, and components.json for controls and slots. The setup topic includes a sample and an AI prompt.',
      assets: 'Use direct public HTTPS links to browser-ready JavaScript and CSS on your site or a CDN. Confirm permission before publishing. Upload the configuration files in Redactd.',
      scope: 'These tools explain setup. They cannot publish assets, upload workspace files or send layouts to custom libraries.'
    },
    canvas: {
      libraries: ['muibook', 'html-foundations'],
      reference: 'Use get_redactd_component_knowledge without a key for supported components.',
      delivery: 'Only for requested delivery, check the active library with get_redactd_context first. A Redactd API key is required. Call create_redactd_recipe once and return the exact canvas_url. Queued delivery does not confirm rendering.'
    },
    designLoop: 'Use run_design_loop_all with a supplied design or project for a local review without a key.',
    webmcp: 'For tools in the open browser tab, read the webmcp-in-the-browser topic.'
  };
}

// Match the WebMCP topic IDs and section boundaries. Ignore headings in code
// samples and keep the nested sections when reading a parent topic.
function indexDocument(source) {
  const text = source.replace(/^\uFEFF/, '').replace(/\r/g, '')
    .replace(/^-- [a-z0-9-]+ --\n/gim, '')
    .replace(/^<!-- [\w-]+:(?:start|end) -->\n/gm, '');
  const counts = new Map();
  const headings = [];
  for (const match of text.matchAll(/^```[\s\S]*?^```|^~~~[\s\S]*?^~~~|^(#{2,4}) (.+)$/gm)) {
    if (!match[1]) continue;
    const title = match[2].trim();
    const slug = title.toLowerCase().replace(/[^\w\s-]/g, '').replace(/\s+/g, '-');
    const count = (counts.get(slug) ?? 0) + 1;
    counts.set(slug, count);
    const id = count > 1 ? slug + '-' + count : slug;
    headings.push({ id, title, level: match[1].length, start: match.index });
  }
  return headings.map(({ id, title, level, start }, i) => {
    const next = headings.slice(i + 1).find(h => h.level <= level);
    return {
      id, title, level, url: base + id,
      body: text.slice(start, next?.start).trim(),
      keywords: text.slice(start, headings[i + 1]?.start).toLowerCase()
    };
  });
}

// Recognise onboarding questions even when their wording differs from the headings.
function search(sections, term) {
  if (!term) return sections.filter(s => s.level <= 3);
  const preferred = new Set();
  // Exact titles and configuration filenames outrank incidental mentions.
  const exact = sections.find(s => s.title.toLowerCase() === term || s.id === term.replace(/[.]json$/, ''));
  if (exact) preferred.add(exact.id);
  if (/\b(host(?:ing|ed)?|cdn|https|bundl(?:e|er|ing)|npm)\b/.test(term)) preferred.add(hosting);
  if (/\b(byo|bring your own|(?:my|our|own|custom) (?:(?:web )?components?|librar(?:y|ies))|web components?|custom elements?|(?:web )?design systems?)\b/.test(term)) {
    preferred.add(overview);
    preferred.add(setup);
    preferred.add(hosting);
  }
  const matches = sections.filter(s => s.id === term || s.keywords.includes(term));
  const ranked = [...preferred].map(id => sections.find(s => s.id === id)).filter(Boolean);
  return [...new Set([...ranked, ...matches])];
}

let index;
export async function knowledge(args) {
  const { query = '', topic = '', offset = 0 } = args;
  if (Object.keys(args).some(key => !['query', 'topic', 'offset'].includes(key)) ||
      typeof query !== 'string' || query.length > 100 || typeof topic !== 'string' || topic.length > 120 ||
      (query.trim() && topic.trim()) || !Number.isSafeInteger(offset) || offset < 0) {
    throw Error('Use a single query or topic with an optional non-negative integer offset.');
  }

  index ??= indexDocument(await readFile(manual, 'utf8'));
  if (topic.trim()) {
    const entry = index.find(s => s.id === topic.trim());
    if (!entry) throw Error('Unknown topic. Call get_redactd_knowledge without arguments for the index.');
    const { id, title, url, body } = entry;
    const end = offset + 6000;
    return { topic: id, title, url, content: body.slice(offset, end), nextOffset: end < body.length ? end : null };
  }
  const results = search(index, query.trim().toLowerCase());
  const end = offset + 40;
  return {
    topics: results.slice(offset, end).map(({ id, title, url }) => ({ id, title, url })),
    nextOffset: end < results.length ? end : null
  };
}

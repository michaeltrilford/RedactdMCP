import { createInterface } from 'node:readline';
import { readFileSync } from 'node:fs';

const { name, version } = JSON.parse(readFileSync(new URL('../../package.json', import.meta.url), 'utf8'));
const protocols = ['2025-11-25', '2025-06-18', '2025-03-26', '2024-11-05'];

const error = (code, message) => ({ error: { code, message } });
const content = text => [{ type: 'text', text }];

export function startServer(groups, { title, instructions }) {
  const tools = [];
  const handlers = new Map();
  for (const { TOOL_DEFINITIONS, callTool } of groups) {
    for (const tool of TOOL_DEFINITIONS) {
      if (handlers.has(tool.name)) throw new Error('Duplicate tool ' + tool.name);
      tools.push(tool);
      handlers.set(tool.name, callTool);
    }
  }

  async function respond(method, params) {
    switch (method) {
      case 'initialize':
        return { result: {
          protocolVersion: protocols.includes(params.protocolVersion) ? params.protocolVersion : protocols[0],
          serverInfo: { name, title, version },
          instructions,
          capabilities: { tools: {} }
        } };
      case 'ping':
        return { result: {} };
      case 'tools/list':
        return { result: { tools } };
      case 'tools/call': {
        const handler = handlers.get(params.name);
        if (!handler) return error(-32602, 'Unknown tool ' + params.name);
        const args = params.arguments ?? {};
        if (typeof args !== 'object' || Array.isArray(args)) return error(-32602, 'Expected tool arguments.');
        try {
          const response = await handler(params.name, args);
          const data = response?.data ?? response;
          const structuredContent = data && typeof data === 'object' && !Array.isArray(data) ? data : { value: data };
          // Clients without structured results still need the source trees and personas.
          const text = response?.displayText
            ? response.displayText + (data?.context ? '\n' + JSON.stringify({ runRoot: data.runRoot, context: data.context }) : '')
            : JSON.stringify(data);
          return { result: { content: content(text), structuredContent, isError: data?.ok === false } };
        } catch (exception) {
          return { result: { isError: true, content: content(exception.message || 'Tool execution failed.') } };
        }
      }
      default:
        return error(-32601, 'Method not found');
    }
  }

  function send(id, body) {
    process.stdout.write(JSON.stringify({ jsonrpc: '2.0', id, ...body }) + '\n');
  }

  // Each request has its own ID. An in-flight run must not block a ping.
  createInterface({ input: process.stdin, crlfDelay: Infinity }).on('line', line => {
    if (!line.trim()) return;
    let message;
    try {
      message = JSON.parse(line);
    } catch {
      return send(null, error(-32700, 'Invalid JSON'));
    }
    if (message?.jsonrpc !== '2.0' || typeof message.method !== 'string') {
      return send(null, error(-32600, 'Invalid request'));
    }
    if (!Object.hasOwn(message, 'id')) return;
    respond(message.method, message.params ?? {})
      .then(body => send(message.id, body))
      .catch(() => send(message.id, error(-32603, 'Request failed')));
  });
}

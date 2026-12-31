const apiKey = {
  type: 'string',
  writeOnly: true,
  description: 'Optional Redactd API key provided by the user for this request. Prefer a private credential field. Omit when already connected. Never repeat the key in output.'
};

const readOnly = { readOnlyHint: true, destructiveHint: false, openWorldHint: false };

export const TOOL_DEFINITIONS = [
  {
    name: 'get_redactd_capabilities',
    description: 'Start here to learn what Redactd can do, how to bring your own (BYO) design system, and which workflows need an API key. Works offline without a key.',
    annotations: readOnly,
    inputSchema: { type: 'object', properties: {}, additionalProperties: false }
  },
  {
    name: 'get_redactd_knowledge',
    description: 'Read the bundled Redactd Docs, including BYO Web Components, hosting, workspaces and configuration. No API key needed. Omit inputs for the index, search by query or read a topic by id. Pass nextOffset as offset to continue.',
    annotations: readOnly,
    inputSchema: {
      type: 'object',
      properties: {
        query: { type: 'string', maxLength: 100, description: 'Search terms such as BYO or hosting.' },
        topic: { type: 'string', maxLength: 120, description: 'A topic id such as connect-your-design-system-with-ai or hosted-resources.' },
        offset: { type: 'integer', minimum: 0 }
      },
      additionalProperties: false
    }
  },
  {
    name: 'get_redactd_context',
    description:
      'Call first for delivery to the active canvas. Check the Redactd connection and active library. If the key is missing, ask the user for their Redactd API key and wait before building. Stop on unsupported libraries. Browser control requires an explicit request.',
    inputSchema: {
      type: 'object',
      properties: { apiKey }
    }
  },
  {
    name: 'create_redactd_recipe',
    description:
      'Default delivery to the active Redactd canvas after get_redactd_context. Queue one validated tree and return the canvas link. Pass the same optional apiKey used for context. Never put keys in the tree.',
    inputSchema: {
      type: 'object',
      properties: {
        apiKey,
        tree: {
          type: 'object',
          description:
            'Root Redactd TreeNode. Use id, type, props, and children. Component types and props must come from the bundled Redactd component knowledge. Put slot placement inside props.slot.',
          required: ['type'],
          properties: {
            id: { type: 'string' },
            type: { type: 'string' },
            props: { type: 'object', additionalProperties: true },
            children: {
              type: 'array',
              items: { type: 'object', additionalProperties: true }
            }
          },
          additionalProperties: true
        },
        open_canvas: {
          type: 'boolean',
          description: 'Whether Redactd should return a one-time canvas replay URL.',
          default: true
        },
        library: {
          type: 'string',
          enum: ['muibook', 'html-foundations'],
          description:
            'Optional supported-library override. Omit to use the library selected in Redactd.'
        },
      },
      required: ['tree']
    }
  },
  {
    name: 'get_redactd_component_knowledge',
    description:
      'Get Redactd component names, Muibook properties and slots, or the HTML Foundations reference. Start with the compact index, then request specific components.',
    inputSchema: {
      type: 'object',
      properties: {
        library: { type: 'string', enum: ['muibook', 'html-foundations'] },
        components: { type: 'array', items: { type: 'string' }, description: 'Names or tags to look up in the Muibook index.' },
        format: {
          type: 'string',
          enum: ['index', 'summary', 'full'],
          description: 'Default index is compact. Summary includes the entire ruleset. Full also includes the raw registry.'
        }
      }
    }
  }
];

export const TOOL_DEFINITIONS = [
  {
    name: 'get_redactd_context',
    description:
      'Return whether the active Redactd library is Muibook or HTML Foundations. Custom libraries are reported as unsupported.',
    inputSchema: {
      type: 'object',
      properties: {}
    }
  },
  {
    name: 'create_redactd_recipe',
    description:
      'Queue a valid Redactd component tree into the user active Redactd canvas. Requires REDACTD_API_KEY configured in the MCP server environment. Never provide the key in tool arguments or chat.',
    inputSchema: {
      type: 'object',
      properties: {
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

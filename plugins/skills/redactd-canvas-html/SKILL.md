---
name: redactd-canvas-html
description: Create or modify semantic HTML Foundations UI on an active Redactd canvas using Redactd's native HTML element registry and html-* class system. Use when building plain HTML/CSS pages, sections, articles, navigation, lists, media, or forms in Redactd instead of using Muibook Web Components.
---

# Redactd Canvas: HTML

Build Redactd canvas trees from the default **HTML Foundations** library. Use native semantic
elements and the provided `html-*` classes; do not substitute Muibook components.

## Before building for a canvas

For direct canvas delivery, call `get_redactd_context` **first**, before creating any design, JSON or scratch files. Use an existing connection, or pass the optional `apiKey` if the user already provided one for Redactd. If the key is missing or rejected, ask in chat and wait for the answer.

> What’s your Redactd API key? Find it under **Profile → Settings → API Key** or **Team Settings → Account Settings → API Key**.

Use the host’s private credential field when available. Never echo a key, put it in the tree, write it into a file or pass it to a shell. Retry the context check with the supplied `apiKey` and use it only for the Redactd tools. Verify the active library is `html-foundations` before building. Do not ask for a key for local JSON, files, component questions, Design Loop preparation or an explicitly requested browser workflow.

Read [references/html-foundations.md](references/html-foundations.md) before authoring a tree. It is
the source of truth for available Redactd types, props, class presets, valid structures, and
accessibility rules.

## Tree contract

Build one root JSON object. Every node must contain all four fields:

```json
{
  "id": "unique_descriptive_id",
  "type": "Section",
  "props": { "class": "html-section-stack" },
  "children": []
}
```

- Give every node a unique, descriptive `id`.
- Use only the PascalCase Redactd HTML types in the reference.
- Put authored text in `props.text`.
- Put styling hooks in `props.class`; use `props.style` only for a necessary one-off adjustment.
- Always include `children`. Keep it empty for leaves and native void elements.
- Put slot placement in `props.slot` when a parent contract requires it.
- For manual import, provide the root tree itself without an API wrapper.

## Authoring workflow

1. Read the HTML Foundations reference.
2. Interpret the request or wireframe as semantic structure, content hierarchy, and layout intent.
3. Choose the most meaningful native element before considering `Div`.
4. Choose existing `html-*` classes that match the visual intent.
5. Build a shallow, readable tree and validate every type, prop, class, relationship, and ID.
6. Follow the delivery instructions below.

## Semantic rules

- Use one `Main` for the document's primary content.
- Use `Section` for a thematic region, `Article` for self-contained content, `Aside` for supporting
  content, `Nav` for navigation, and `Header`/`Footer` for introductory or closing content.
- Use `Heading1` through `Heading6` in a logical hierarchy and `Paragraph` for prose.
- Use `UnorderedList` or `OrderedList` with `ListItem` children.
- Use `DefinitionList` with ordered `DefinitionTerm` and `DefinitionDetail` pairs.
- Use `Select` with `Option` children.
- Use `Fieldset` with `Legend` for related controls.
- Pair each visible `Label.props.for` with its control's `props.id`.
- Give form controls meaningful `id` and `name` values.
- Give `Image` meaningful `alt` text, or `alt: ""` only when intentionally decorative.
- Keep `Image`, `Input`, and `HorizontalRule` children empty.
- Never invent framework components, class names, props, or CSS tokens.

## Class system

- Treat classes as reusable presentation and layout hooks, not semantic replacements.
- Prefer a supplied class or supported class composition from the reference.
- Combine only documented compatible classes, such as
  `html-field-group html-vstack html-vstack--tight`.
- Prefer `html-vstack`, `html-hstack`, and `html-grid` for layout.
- Prefer `html-surface` or `html-card` for surfaced regions.
- Prefer `html-eyebrow`, `html-heading-display`, and `html-paragraph-lede` for editorial hierarchy.
- Use invalid form classes only when the requested state is invalid or erroneous.

## Wireframes

Treat a wireframe as intent rather than pixel-perfect output. Infer semantic regions, heading
hierarchy, repeated patterns, layout direction, and content relationships. Treat unlabelled boxes
as layout regions by default, not automatic cards. Use `Div` only when no semantic element fits.
Produce a reasonable first pass without blocking on minor ambiguity.

## Canvas delivery

1. For a file or JSON request, return the validated tree without sending it.
2. For delivery to the active canvas, use Redactd MCP by default. After the context check, call `create_redactd_recipe` once with the validated `tree`, `library: "html-foundations"` and `open_canvas: true`. Pass the same optional `apiKey` as in the context check.
3. On success, report the command as queued and return the exact `canvas_url`. Only confirm rendering if separately verified. On failure, report the error and request ID if available. Do not resend an ambiguous delivery.
4. If the MCP tools are unavailable, explain what blocked delivery. If only the key is missing, ask for it as above. Never switch to browser, desktop or clipboard control unless the user explicitly requests that method.

## Browser workflow only on explicit request

1. If your host provides browser control, use the already-open Redactd canvas tab when available. Do not open a duplicate.
2. Serialize the root tree with `JSON.stringify(tree)` and write it to the tab clipboard.
3. Select the wider canvas background so the selected item is `Canvas`.
4. Open the canvas ellipsis menu and choose **Paste JSON**.
5. Verify the pasted structure and the `✓ Pasted` confirmation.
6. Preserve existing canvas content unless the user explicitly asks to replace it.

Never use **Cut**, **Delete**, or **Copy for AI** as a substitute for **Paste JSON**.

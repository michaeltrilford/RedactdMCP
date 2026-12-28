---
name: loop
description: Run Redactd Design Loop on Redactd designs with an AI client that supports the Design Loop MCP tools. Prepare a run, review the UI with personas, write distinct iterations and save a selected result.
---

# Loop

Use this skill when the user says `loop`, `Loop`, or asks to run Redactd Design Loop on a Redactd JSON artifact. This workflow works in any host that exposes the Design Loop MCP tools, including Codex, Antigravity and Claude.

## Workflow

1. Call `run_design_loop_all` with the attached artifact path, project path, or inline Redactd pages. The same MCP server can be installed in different AI clients.
2. Use the `context` included in the result. It contains full source design trees, a design summary and the selected persona guidance. Do not ask the client to open `contextPath` when this data is already returned.
3. Review the artifact with the connected AI client using the packaged persona context.
4. Produce structured critique scores, persona reports, and differentiated iteration loops.
5. Call `write_loop_artifacts` with the critique and iteration payload, using the returned `runRoot`. Save complete Redactd design trees for each iteration.
6. If a strongest result is selected, call `save_design_loop_output` with `finalJson` and the same `runRoot`.
7. Reply briefly with the run folder, docs link and recommended iteration when available. The existing folder can still be imported into Redactd for comparison.

## Defaults

- Review path: `all`
- Exploration depth: `4` by default. Use `8` only when the user explicitly asks for exhaustive/crazy-eights exploration.
- Variation mode: `safe`
- Selected folder: if the AI client exposes a local workspace, pass that folder as `outputRoot` unless the user asks for another destination.
- Output: use the selected workspace folder by default. If no workspace is known, the plugin infers from `projectPath` or `artifactPath` and writes `Redactd-Design-Loop/<project>/` beside that source. Inline designs without a workspace use `~/Redactd-Design-Loop/redactd-inline/`.
- Preview images: capture PNG previews by default when Playwright is available, using `https://redactd.xyz/design-loop-preview` unless `REDACTD_DESIGN_LOOP_PREVIEW_URL` is set. If capture is unavailable, continue the run and write `previews/capture-status.json`.
- Docs: `https://redactd.xyz/docs#design-loop`

## Rules

- Use the exposed Design Loop MCP tools only. Do not inspect the plugin bundle, import local source files, create temporary runner scripts, use Node REPL fallbacks, or run shell-based fallback workflows.
- If Design Loop MCP tools are unavailable, explain that the plugin must be installed or refreshed in the current AI client before continuing.
- Do not use local heuristic critique or fake iteration output.
- Do not inject critique notes into the design JSON.
- Iterate only with component types present in the source artifact unless the source system clearly supports more.
- Make iteration loops meaningfully different.
- Keep reports compact: 1-2 friction points, 1 confusion point, and 1-2 recommendations per persona.
- Include report metrics `csat`, `frictionScore` and `clarityScore` on a 1–10 scale and a boolean `taskSuccess`. If you omit them, the plugin will synthesize metrics from the report findings.
- Keep iteration metadata compact: a short summary plus the minimum useful changes/retained/risks lists.
- Use the full persona shape from context: context, traits, goals, behavior, focus, avoids, and successCriteria.
- Every persona report must include at least one persona-specific concern and one persona-specific recommendation.
- Do not submit duplicated persona reports with different names.
- The saved persona reports are the source of truth.
- The critique summary should distinguish shared vs specific feedback using `consensusFindings`, `userOnlyFindings`, `stakeholderOnlyFindings`, and `outlierFindings`.
- Keep user-facing replies short.

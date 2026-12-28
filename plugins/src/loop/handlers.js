import {
  getRunOutputs,
  prepareRedactdImport,
  runDesignLoop,
  saveDesignLoopOutput,
  writeLoopArtifacts
} from '../core/design-loop/service.js';

function formatRunDesignLoop(result) {
  const lines = [
    '# Redactd Design Loop',
    '- Review and iteration: your connected AI client',
    `- Review path: ${result.personaPath}`,
    `- Depth: ${result.explorationDepth} (${result.explorationLabel})`,
    `- Mode: ${result.variationLabel}`,
    '- Docs: [redactd.xyz/docs#design-loop](https://redactd.xyz/docs#design-loop)',
    `- Run folder: ${result.runRoot}`,
    '',
    'Use the returned `context.pages` design trees and persona guidance. This context is included so clients can continue without opening a local context file.',
    '',
    '## Artifact Summary',
    `- Pages: ${result.summary.totalPages}`,
    `- Component types: ${result.summary.componentTypes.join(', ') || 'none'}`,
    '',
    '## Page Breakdown'
  ];

  for (const page of result.summary.pageSummaries) {
    lines.push(`- ${page.fileName}: ${page.totalNodes} nodes`);
    lines.push(`  Components: ${Object.keys(page.componentCounts).join(', ') || 'none'}`);
  }

  return lines.join('\n');
}

export async function callTool(name, args) {
  if (name === 'run_design_loop') {
    const result = await runDesignLoop(args);
    return {
      displayText: formatRunDesignLoop(result),
      data: result
    };
  }

  if (name === 'run_design_loop_users') {
    const result = await runDesignLoop({ ...args, personaPath: 'users' });
    return {
      displayText: formatRunDesignLoop(result),
      data: result
    };
  }

  if (name === 'run_design_loop_stakeholders') {
    const result = await runDesignLoop({ ...args, personaPath: 'stakeholders' });
    return {
      displayText: formatRunDesignLoop(result),
      data: result
    };
  }

  if (name === 'run_design_loop_all') {
    const result = await runDesignLoop({ ...args, personaPath: 'all' });
    return {
      displayText: formatRunDesignLoop(result),
      data: result
    };
  }

  if (name === 'get_run_outputs') {
    return await getRunOutputs(args);
  }

  if (name === 'save_design_loop_output') {
    return await saveDesignLoopOutput(args);
  }

  if (name === 'write_loop_artifacts') {
    return await writeLoopArtifacts(args);
  }

  if (name === 'prepare_redactd_import') {
    return await prepareRedactdImport(args);
  }

  throw new Error(`Unknown tool: ${name}`);
}

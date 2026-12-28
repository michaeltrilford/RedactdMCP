function buildRunInputSchema() {
  const properties = {
    prompt: {
      type: 'string',
      description: 'Optional user guidance about what to change, improve, or preserve.'
    },
    constraints: { type: 'array', items: { type: 'string' } },
    targetSystem: { type: 'string' },
    artifactPath: { type: 'string', description: 'Path to a single saved JSON artifact file.' },
    projectPath: { type: 'string' },
    outputRoot: { type: 'string' },
    initialPages: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          fileName: { type: 'string' },
          document: { type: 'object' }
        },
        required: ['document']
      }
    },
    explorationDepth: {
      type: 'number',
      enum: [1, 2, 4, 6, 8],
      description: '1 = single focused iteration, 2 = focused refinement, 4 = broader exploration and default, 6 = strong variation sweep, 8 = crazy eights mode.'
    },
    variationMode: {
      type: 'string',
      enum: ['safe', 'crazy', 'out_of_this_world'],
      description: 'Choose how far the iterations should push: Safe, Crazy, or Out of this world.'
    },
    personaIds: { type: 'array', items: { type: 'string' } }
  };

  properties.personaPath = {
    type: 'string',
    enum: ['users', 'stakeholders', 'all'],
    description: 'Choose who should review the artifact.'
  };

  return {
    type: 'object',
    properties,
    description: 'Provide exactly one source: artifactPath, projectPath, or initialPages.',
    required: []
  };
}

export const TOOL_DEFINITIONS = [
  {
    name: 'run_design_loop',
    description: 'Prepare a Redactd Design Loop from a supplied artifact. Returns the full source design trees, design summary and persona context so your AI client can write critique and iterations, then save them into the prepared run.',
    inputSchema: buildRunInputSchema()
  },
  {
    name: 'run_design_loop_users',
    description: 'Prepare a Redactd Design Loop using user personas. Returns source design trees and persona context for your AI client to review and iterate.',
    inputSchema: buildRunInputSchema()
  },
  {
    name: 'run_design_loop_stakeholders',
    description: 'Prepare a Redactd Design Loop using stakeholder personas. Returns source design trees and persona context for your AI client to review and iterate.',
    inputSchema: buildRunInputSchema()
  },
  {
    name: 'run_design_loop_all',
    description: 'Prepare a Redactd Design Loop using user and stakeholder personas. Returns source design trees and persona context for your AI client to review and iterate.',
    inputSchema: buildRunInputSchema()
  },
  {
    name: 'get_run_outputs',
    description: 'Load critique and iteration outputs for a previous local Redactd Design Loop run.',
    inputSchema: {
      type: 'object',
      properties: {
        projectPath: { type: 'string', description: 'Absolute path to the previous run folder containing run-manifest.json.' }
      },
      required: ['projectPath']
    }
  },
  {
    name: 'save_design_loop_output',
    description: 'Save the AI-selected final Redactd JSON designs and a summary into a prepared local Design Loop run.',
    inputSchema: {
      type: 'object',
      properties: {
        runRoot: { type: 'string' },
        notes: { type: 'string' },
        finalJson: { type: 'array', items: { type: 'object' } }
      },
      required: ['runRoot', 'finalJson']
    }
  },
  {
    name: 'write_loop_artifacts',
    description: 'Write your critique and iteration results into a prepared local Design Loop run. Use the context returned by the run tool and save complete Redactd design JSON trees for each iteration.',
    inputSchema: {
      type: 'object',
      properties: {
        runRoot: { type: 'string' },
        capturePreviews: {
          type: 'boolean',
          description: 'Capture PNG previews for baseline and iteration designs when Playwright is available.'
        },
        critique: {
          type: 'object',
          properties: {
            summary: {
              type: 'object',
              properties: {
                strongestFrictionFindings: { type: 'array', items: { type: 'string' } },
                strongestConfusionFindings: { type: 'array', items: { type: 'string' } },
                topRecommendations: { type: 'array', items: { type: 'string' } },
                consensusFindings: { type: 'array', items: { type: 'string' } },
                userOnlyFindings: { type: 'array', items: { type: 'string' } },
                stakeholderOnlyFindings: { type: 'array', items: { type: 'string' } },
                outlierFindings: { type: 'array', items: { type: 'string' } }
              }
            },
            scores: { type: 'object' },
            reports: {
              type: 'array', minItems: 1,
              items: {
                type: 'object',
                description: 'One report per persona. Use the provided persona ID and distinct findings.',
                properties: {
                  personaId: { type: 'string' },
                  frictionPoints: { type: 'array', items: { type: 'string' } },
                  confusionPoints: { type: 'array', items: { type: 'string' } },
                  recommendations: { type: 'array', items: { type: 'string' } },
                  csat: { type: 'number' },
                  frictionScore: { type: 'number' },
                  clarityScore: { type: 'number' },
                  taskSuccess: { type: 'boolean' }
                }
              }
            }
          },
          required: ['scores', 'reports']
        },
        iteration: {
          type: 'object',
          properties: {
            loops: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  loopNumber: { type: 'number' },
                  strategy: { type: 'string' },
                  whyThisExists: { type: 'string' },
                  summary: { type: 'string' },
                  changes: { type: 'array', items: { type: 'string' } },
                  retained: { type: 'array', items: { type: 'string' } },
                  risks: { type: 'array', items: { type: 'string' } },
                  scores: { type: 'object' },
                  pages: {
                    type: 'array',
                    items: {
                      type: 'object',
                      properties: {
                        fileName: { type: 'string' },
                        document: { type: 'object' }
                      },
                      required: ['fileName', 'document']
                    }
                  }
                },
                required: ['loopNumber', 'summary', 'pages']
              }
            },
            recommendedLoopNumber: { type: 'number' }
          },
          required: ['loops']
        }
      },
      required: ['runRoot', 'critique', 'iteration']
    }
  },
  {
    name: 'prepare_redactd_import',
    description: 'Shape final loop output into a reviewable Redactd import payload.',
    inputSchema: {
      type: 'object',
      properties: {
        targetSystem: { type: 'string' },
        finalJson: { type: 'array', items: { type: 'object' } }
      },
      required: ['finalJson']
    }
  }
];

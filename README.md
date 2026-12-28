# Redactd MCP

Build a layout on the Redactd canvas, then explore alternatives with Design Loop. One local MCP server supplies both sets of tools to Codex, Antigravity, Claude Desktop and other clients that support stdio.

- **Canvas** provides Muibook component knowledge, HTML Foundations guidance and a way to send a component tree to Redactd.
- **Design Loop** prepares the design and review personas for the AI in your current app. That AI critiques the design and produces the iterations. The server saves the results as an editable run.

## Install

Use Node.js 18 or later. Pick one installation per client to avoid duplicate tools.

### Codex

In Plugins, add the marketplace `michaeltrilford/RedactdMCP` on `main`. If you use sparse checkout, include `.agents/plugins` and `plugins`. Install **Redactd MCP** and start a new chat.

From the Codex CLI, run

```sh
codex plugin marketplace add michaeltrilford/RedactdMCP
codex plugin add redactd-mcp@redactd-mcp
```

### Antigravity and Claude Desktop

Clone the repository once.

```sh
git clone https://github.com/michaeltrilford/RedactdMCP.git
cd RedactdMCP/plugins
```

Run the command for each app you use, then quit and reopen that app.

| Client | Install or refresh |
| --- | --- |
| Antigravity | `npm run install:antigravity` |
| Claude Desktop | `npm run install:claude` |

Antigravity gets a global plugin in `~/.gemini/config/plugins/redactd-mcp`. The Claude installer backs up the existing desktop configuration under `~/.local/share/redactd-mcp/backups`, preserves other servers and registers a versioned local copy. Both installers use the Node executable that runs the installer. Rerun the installer if you remove that Node version. To update a clean checkout, pull the latest changes and rerun the same command.

### Other MCP clients

Register `node` with the absolute path to the entry point as its only argument. Replace the example path with your checkout. If your app cannot locate Node, use the absolute path to the Node executable as well.

```json
{
  "mcpServers": {
    "redactd-mcp": {
      "command": "node",
      "args": ["/absolute/path/to/RedactdMCP/plugins/src/index.js"]
    }
  }
}
```

This is a local stdio server. A client that only accepts a hosted URL needs a different connection.

## Try Canvas

> Create a sign-in form with Muibook and add it to my open Redactd canvas.

If the client has browser access, it can paste a validated tree into an open Redactd canvas. The client can also return the JSON for **More actions → Paste JSON**.

For direct API delivery, set `REDACTD_API_KEY` in the local server environment through your client's configuration. Keep credentials out of chats and repository files. The component reference and local Design Loop work without a key.

## Try Design Loop

1. Select a frame in Redactd. In the right panel, open **… → Copy JSON**. Paste that JSON into your AI client, attach a component JSON file or supply a local project folder.
2. Ask the client to review your design. For example, “Run Design Loop on this checkout, explore four alternatives and save the strongest one.” For eight directions, ask for Crazy Eights.
3. Drag the entire `design-loop-run` folder onto the Redactd canvas to compare the baseline, feedback, variants and selected output. To use just the selected result, open the design JSON under `final/`.

The default is four directions with both user and stakeholder personas. These are simulated reviews. Use them to decide what to test with real people.

The client can specify an output directory. With no directory specified, file and project runs use a `Redactd-Design-Loop` directory near the source. Pasted designs default to `~/Redactd-Design-Loop/redactd-inline/`. Each new run has its own folder. Private Cloud designs still require copying the selected frame's JSON into the client.

For optional PNG previews, install Playwright and Chromium in the plugin folder before installing the client integration (`npm ci` and `npx playwright install chromium`). The renderer defaults to `https://redactd.xyz/design-loop-preview`. To skip rendering, set `REDACTD_DESIGN_LOOP_CAPTURE_PREVIEWS=false` in the server environment.

## Upgrading from the separate plugins

Install Redactd MCP and check that your client lists both `get_redactd_component_knowledge` and `run_design_loop_all`. Then disable the previous Redactd Canvas and Redactd Design Loop plugins in that client. The old plugin IDs do not automatically switch to the new marketplace. Your design files and run folders stay where you saved them. The [standalone CLI](https://github.com/michaeltrilford/RedactdDesignLoopCLI) remains separate.

## Development

The shared implementation lives in `plugins/src/`. Canvas and Design Loop each supply tool definitions and handlers to the same stdio server. Keep client setup in the installers and manifests. Run `npm test` from `plugins/` for the offline integration checks.

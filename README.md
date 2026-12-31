# Redactd MCP

Explore Redactd, build a layout on the canvas and review alternatives with Design Loop. One local MCP server supplies these tools to Codex, Antigravity, Claude Desktop and other clients that support stdio.

- **Docs** explains how to bring your own design system, host Web Components and configure a workspace. You can read the guide offline without an account or API key.
- **Canvas** provides Muibook component knowledge, HTML Foundations guidance and a way to send a component tree to Redactd.
- **Design Loop** prepares the design and review personas for the AI in your current app. That AI critiques the design and produces the iterations. The server saves the results as an editable run.

## Bring your own design system

> How can I use my own Web Components in Redactd? Show me where to host the JavaScript and CSS and how to connect one component first.

Start with `get_redactd_capabilities`. Use `get_redactd_knowledge` with `{"query":"BYO"}` to find the relevant Docs, or open a topic directly.

| Goal | Topic |
| --- | --- |
| [Connect your first component](https://redactd.xyz/docs#connect-your-design-system-with-ai) | `connect-your-design-system-with-ai` |
| [Check hosting requirements](https://redactd.xyz/docs#hosted-resources) | `hosted-resources` |
| [Map tags and resources](https://redactd.xyz/docs#renderer) | `renderer` |
| [Define editable properties and slots](https://redactd.xyz/docs#components) | `components` |

Keep the JavaScript and CSS on your site or a CDN. You control publishing and configuration uploads in **Workspaces**. Direct MCP canvas delivery supports Muibook and HTML Foundations.

## Install

Use Node.js 18 or later. Choose the plugin for your app to get the skills and MCP tools together. A direct MCP connection is also available. Use one registration per environment to avoid duplicate tools.

### Codex

In Plugins, add the marketplace `michaeltrilford/RedactdMCP` on `main`. If you use sparse checkout, include `.agents/plugins` and `plugins`. Install **Redactd MCP** and start a new chat.

From the Codex CLI, run

```sh
codex plugin marketplace add michaeltrilford/RedactdMCP
codex plugin add redactd-mcp@redactd-mcp
```

### Claude

**Claude Code** can install the plugin from the GitHub marketplace. Run these commands in a Claude Code session.

```text
/plugin marketplace add michaeltrilford/RedactdMCP
/plugin install redactd-mcp@redactd-mcp
/reload-plugins
```

**Claude Desktop** also has an account plugin list. To add Redactd MCP there, open **Plugins**, choose **Add → Upload plugin** and select `redactd-mcp.zip`. To build that file from a checkout, run `npm run package:claude` in `plugins/` with Node and the `zip` command available. The archive is written to `dist/` at the top of the checkout. Upload the plugin archive, not GitHub’s full source ZIP.

The [Claude plugin guide](https://support.claude.com/en/articles/13837440-use-plugins-in-claude) explains where plugins run. Use Cowork or Claude Code for the local MCP tools. Ordinary Claude chat can use the skills but cannot start this plugin’s local server.

### Antigravity

Clone the repository and install the plugin globally. Restart Antigravity to reload the tools.

```sh
git clone https://github.com/michaeltrilford/RedactdMCP.git
cd RedactdMCP/plugins
npm run install:antigravity
```

The installer uses the current Node executable and writes the plugin to `~/.gemini/config/plugins/redactd-mcp`. With the Antigravity CLI, you can alternatively run `agy plugin install ./plugins` from the repository root.

### Direct Claude Desktop connection

To register only a local server, run `npm run install:claude` from the cloned `RedactdMCP/plugins` folder. Quit and reopen Claude Desktop. This updates `claude_desktop_config.json` and leaves the Plugins list unchanged. The installer saves a backup under `~/.local/share/redactd-mcp/backups` and preserves other servers.

For either npm installer, pull the latest changes and rerun the same command to update. Rerun it if you remove the Node version used at installation.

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

## Connect your canvas

Ask for a design in chat. The assistant checks the active Redactd library before building. If it needs your **Redactd API key**, it asks for it and waits. Find the key controls in **Profile → Settings → API Key** or **Team Settings → Account Settings → API Key**. Regenerating a key invalidates the existing one.

Use a private credential field when available. Ordinary chat messages and tool inputs can be retained by your AI client. Redactd MCP uses a supplied `apiKey` for that tool call only. It does not save the supplied value. You can ask for JSON or run a local Design Loop without a key.

### Optional saved connection

On macOS, run this in a private terminal. Enter the key only at the hidden prompt. The final `-w` must stay at the end, with no value after it.

```sh
/usr/bin/security add-generic-password -s redactd-mcp -a REDACTD_API_KEY -U -w
```

This adds or updates one Keychain item shared by local Redactd MCP installations under your Mac account. The server reads it on demand for the built-in Redactd context and recipe endpoints. To disconnect, delete the `redactd-mcp` item in Keychain Access. Set `REDACTD_KEYCHAIN=0` to turn off lookup for one server.

On any platform, you can set `REDACTD_API_KEY` in the MCP server environment through your client's secret settings. This takes precedence over Keychain and is required for custom endpoints. Only the built-in endpoints accept user-supplied keys. Keep keys out of designs and project files.

## Try Canvas

> Create a sign-in form with Muibook and add it to my active Redactd canvas.

The client checks the active library with `get_redactd_context` and queues the layout with `create_redactd_recipe`. The open canvas receives the command. If it was closed, use the returned one-time link. A successful queue response confirms receipt, not rendering.

If the connection is unavailable, the client reports the problem. Browser control requires an explicit request. You can always request a JSON file and use **More actions → Paste JSON** yourself. Component knowledge and local Design Loop work without a key.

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

The public manual comes from `RedactdPro/DOC.md`. With the two checkouts side by side, run `npm run sync:docs` in `plugins/` to update the bundled copy. The local plugin refresh does this automatically when Pro is present. Commit the refreshed `plugins/assets/redactd-docs.md` with the plugin. Installed clients read that copy on demand.

The shared implementation lives in `plugins/src/`. Canvas and Design Loop each supply tool definitions and handlers to the same stdio server. Keep client setup in the installers and manifests. Run `npm test` from `plugins/` for the offline integration checks.

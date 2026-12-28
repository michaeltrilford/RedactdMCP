# Redactd MCP maintenance

If I report something wrong, give a short sense check before editing.

Canvas and Design Loop ship together. Keep the marketplace, plugin ID and MCP server name at `redactd-mcp`. The display name is **Redactd MCP**.

When updating tools, skills, personas, component knowledge or package metadata, run the following from the repository root.

```sh
codex plugin marketplace add "$PWD"
cd plugins
npm run refresh:plugin
npm run install:antigravity
npm run install:claude
```

Refresh only the client integrations installed on the user's machine. The Codex refresh script updates the build version in the package, lockfile and manifest, runs the offline tests, reinstalls from the configured local marketplace and compares the cache to the source. Verify the Antigravity and Claude registrations use the same version. Start a fresh chat after refresh. Restart the desktop apps if they still show old tools.

The Muibook skill and component knowledge are maintained in the sibling Muibook repository and synchronised into this package. Keep the working source independent of any retired repositories.

## Using the canvas

Design with real Web Components or HTML. Start with Muibook or HTML Foundations without setting up a workspace. Looking for the earlier editor? Open [Redactd Classic](https://classic.redactd.xyz).

-- space-300 --

### Create your first design

1. Open **Components** and drag a **Heading** onto empty canvas. You can edit it there without a frame.
2. Double-click the heading, type a title and press **Enter**. Press **Esc** to cancel an edit.
3. To build a screen, add a **Frame** and drag components into it. You can also drop a recipe onto empty canvas to create a frame with its components already arranged.
4. Press `1` to fit the page in view. Press `Cmd/Ctrl + S` to save your canvas as JSON.

Use **+** beside the page tabs to start another page. For a different starting point, press `/` to search components and recipes. Check **Target Element** before inserting a result. Search defaults to **New Frame**.

-- space-300 --

### Canvas controls

#### Select and move

- In **Design**, drag across empty canvas with the mouse to select several items. Hold **Shift** as you drag to add to the selection. Drag a selected item to move the selection together.
- Hold **Space** and drag to pan, or drag with the middle mouse button. Press `Z` for the zoom tool and `V` to return to the pointer.
- Double-click inside a frame to reach a component. Use **Layers** to select a nested item directly. **Option/Alt + click** opens properties and **Option/Alt + Shift + click** selects a containing component.
- Drag a sticker directly onto a frame or move a selected sticker within it. **Float** turns on automatically and the sticker stays where you drop it. Inside a stack or card, turn on **Float** yourself to move an item freely.
- With **Float** on, drag, use the arrow keys or enter **X** and **Y** in the inspector. The first move sets `position: absolute`. Turn off **Float** to return the item to the layout.
- Drag a component out of its frame onto empty canvas to place it there. Hold **Option/Alt** to leave a copy in the frame. Slides get a frame automatically.
- To move a component between frames, drop it into a compatible container. Drop above or below a sibling to reorder it in a vertical stack. In a horizontal stack, drop to the left or right.

-- space-200 --

#### Organise a page

- Select a standalone component and open **…**. Choose **Wrap in Frame** to give it a frame or **Create Fragment** to start a stack in the same spot.
- **Frames** hold the components of a screen. Double-click a frame name to rename it. Add a tag in square brackets, such as `Start screen [mobile]`.
- **Sections** fit around related frames. **Fragments** arrange items in a row or column. Choose **Gap** to set a custom distance or use a spacing token.
- **Option/Alt + drag** makes a copy. Drag the fragment label to copy the entire fragment.
- Select a frame, fragment or section and open its colour swatch to change the background. **Custom** accepts a colour value. **Surface** and **Colour** show the tokens available in your library.

-- space-300 --

### Styles and sizing

Select a component and choose **Edit properties** in its toolbar. **Styles** shows the options for that component. Type to filter the list and select a style to add it. Remove a tag with its ×.

#### Centre a heading

1. In the default Muibook library, select a **Heading** inside a frame.
2. In **Styles**, choose **Centre text**, then **Fill width**. The heading now spans its parent and the text sits in the middle.
3. Drag the right resize handle. The new width replaces **Fill width** and the text stays centred. Choose **Fill width** again to follow the parent.

If the heading hugs its text, there is no extra space to show the alignment. Try a wider frame or drag the right handle out first.

-- space-200 --

#### Change text and line colours

In the Muibook library, choose **Text colour** in **Styles** for a **Heading**, **Body**, **Quote** or **Link**. For a **Rule**, choose **Line colour**. Use the swatch to select a colour token or enter a custom value. Remove the tag to restore the component’s own colour.

Links keep their theme colours on hover, focus and when disabled. HTML and prototype exports keep your colour choices.

-- space-200 --

#### Size a component or frame

- **Hug** fits the selection to its contents. **Fill** on a component uses its parent’s width. Double-click the width handle to switch between the two widths.
- **Fill** on a frame restores its full width or matches the widest frame in its fragment.
- Drag the corner handle to change both dimensions. Slides resize proportionally.
- For a tall Muibook **Card**, choose **Stretch body** in **Styles** to keep the actions at the bottom.
- For an accordion, choose **Open** on its toolbar to edit the contents, then **Close** when you finish.

-- space-300 --

### Distribute content

Use this when you have several copies of a design and want different text in each one.

#### Make copies

To start from one row, select it and press **Cmd/Ctrl + D**. Enter **4** for four extra copies. The direction follows the parent layout by default. When the parent supports both directions, press **V** for vertical or **H** for horizontal while the number field is focused. Press **Enter** to leave all five rows selected, ready to paste. Press **Esc** to cancel.

#### Fill text layers

Select five titles with **Cmd-click** on Mac or **Ctrl-click** on Windows, on the canvas or in **Layers**. Copy five lines or this array and press **Cmd/Ctrl + V**. You can also choose **Paste and distribute** in the side panel.

```json
["Melbourne", "Sydney", "Brisbane", "Perth", "Adelaide"]
```

Redactd fills the titles from top to bottom in **Layers**, regardless of click order. To see the format for your own selection, press **Cmd/Ctrl + C** before copying new content. That copies the existing values as a JSON array you can edit or give to an AI.

#### Fill entire rows

To fill titles and descriptions together, select whole rows. For two rows, copy two spreadsheet columns without headers or paste an array like this one.

```json
[
  { "title": "Melbourne", "description": "Explore the laneways" },
  { "title": "Sydney", "description": "Walk along the harbour" }
]
```

You can also choose **Edit with AI** and ask for a title and description for each selected row. Redactd keeps the layout and styling. If the count or fields don’t match, nothing changes. Press **Cmd/Ctrl + Z** to undo a distribution in one step.

-- space-300 --

### Design and Prototype

**Design** is where you select, move and edit components. **Prototype** lets you try controls and follow links. If dragging on empty canvas does nothing, check the active tab in the right panel.

1. Create two frames on the same page. Add a button to the first.
2. Open the right panel and choose **Prototype**. Set **Starting frame** to the first frame.
3. Hold **Cmd** on Mac or **Ctrl** on Windows and click the button. Set **On click, navigate to** to the second frame.
4. Click the button normally to try the link. Choose **Design** to resume editing.

-- space-300 --

### Save and export

- **Editable canvas** — Press `Cmd/Ctrl + S` to save JSON and `Cmd/Ctrl + O` to reopen it. Keep the original files for images stored in this browser.
- **Cloud files** — Sign in, then press `\` followed by `U` to save or `O` to open your files.
- **HTML** — Select the frame or standalone component you want to share. Press `\` followed by `E`.
- **Prototype ZIP** — In the **Prototype** tab, check the starting frame and choose **Export prototype ZIP**. This includes the frames on the current page and their links.

-- space-300 --

### Keyboard shortcuts

<!-- canvas-shortcuts:start -->
Press `Shift + /` (`?`) on the canvas or [view the keyboard shortcuts in Redactd Pro](https://redactd.xyz/docs#keyboard-shortcuts).
<!-- canvas-shortcuts:end -->

-- space-400 --

## AI and imports

### Generate a layout

Press `\` then `A` to open the prompt bar. Choose a provider and model from the selector. If the provider needs a key, use **Add Key**. Describe the screen and what each component should do. For example, try “Create a sign-in form with an email field, a password field and a Continue button.”

-- space-300 --

### Redactd MCP

Use one Redactd MCP plugin to build editable layouts with Canvas and compare alternatives with Design Loop. Choose the instructions for your AI app.

[Redactd MCP on GitHub](https://github.com/michaeltrilford/RedactdMCP) • [Standalone Design Loop CLI](https://github.com/michaeltrilford/RedactdDesignLoopCLI)

-- space-200 --

#### Send a design to Redactd

Use the Redactd MCP tools to send a design directly into the active Redactd workspace. If you’re not connected, the assistant asks for your Redactd API key before building. Start with this prompt.

```prompt
Create a sign-in form with Muibook. Check the active Redactd library, then send the finished, editable design to my active canvas with Redactd MCP. Tell me when it is queued and give me the canvas link.
```

Keep the editor tab you want to receive the design visible. A queued design appears once as an editable frame. If the editor was closed, open the canvas link with the same Redactd account. Muibook links use the current built-in component library.

Find your key under **Settings → Account Settings → API Key**. Redactd shows the key once. It works until you revoke or replace it. Use your AI client’s private credential field when available.

If you only need the JSON, ask for the finished tree to use with **More actions → Paste JSON**.

To set up your own components, see [Connect your design system with AI](#connect-your-design-system-with-ai).

-- space-200 --

#### Install in Codex

In Codex, open **Plugins**, add the marketplace below and install **Redactd MCP** (`redactd-mcp`). Start a fresh chat.

~~~text
Source: michaeltrilford/RedactdMCP
Git ref: main
Sparse paths:
.agents/plugins
plugins
~~~

-- space-200 --

#### Install in Antigravity

With Node.js 18 or later, run these commands once. If you already have the repository, start in its `plugins` folder and run just the last command.

~~~bash
git clone https://github.com/michaeltrilford/RedactdMCP.git
cd RedactdMCP/plugins
npm run install:antigravity
~~~

Reopen Antigravity to load the plugin.

-- space-200 --

#### Install in Claude

In Claude Desktop, open **Plugins → Add → Upload plugin**, choose `redactd-mcp.zip` and select **Upload**. Start a new session and look for **Redactd MCP** under **Your plugins**. Use Cowork or Claude Code for the local MCP tools. The [Claude setup guide](https://github.com/michaeltrilford/RedactdMCP#claude) explains how to build the archive.

If you use Claude Code directly, you can install from GitHub instead. Run each command separately.

~~~text
/plugin marketplace add michaeltrilford/RedactdMCP
/plugin install redactd-mcp@redactd-mcp
/reload-plugins
~~~

-- space-200 --

#### Connect directly over MCP

Choose this option if you only need the server. A direct connection won’t add a card to the Plugins list. In Claude Desktop, run `npm run install:claude` from `RedactdMCP/plugins` and reopen Claude.

For other clients that support local stdio servers, use Node.js 18 or later and replace the example path with the absolute path to your checkout.

~~~json
{
  "mcpServers": {
    "redactd-mcp": {
      "command": "node",
      "args": ["/absolute/path/to/RedactdMCP/plugins/src/index.js"]
    }
  }
}
~~~

Find **API Key** under **Profile → Settings** or **Team Settings → Account Settings**. Use a private credential field when available. Your AI client may save ordinary messages and tool inputs. To skip the prompt, see [optional saved connections](https://github.com/michaeltrilford/RedactdMCP#optional-saved-connection).

If you previously installed separate Canvas or Design Loop plugins, disable them once you see both toolsets in Redactd MCP.

The plugin does not yet read private Redactd Cloud documents directly. Design Loop starts from copied or attached Redactd JSON, and its complete run folder can be imported back into the canvas. A Cloud document name or link alone does not provide the design data.

-- space-300 --

### WebMCP in the browser

In a browser with WebMCP enabled, run `get_redactd_capabilities` with no inputs. It lists the tools available on the current page, the installed Muibook version and how to compose a layout. In Chrome, open **DevTools → Application → WebMCP** to run tools manually.

The sign-in page and Docs offer read-only discovery and knowledge lookups. Open the built-in Muibook canvas to inspect or insert items in that tab without an API key. Check `get_canvas_context` for `canInsert` before editing. For delivery from a separate AI client, see [Redactd MCP](#redactd-mcp).

Both insert tools use the current visible page by default. To guard against an unexpected page switch, pass the `pageId` from `get_canvas_context`. A mismatch cancels the insertion. Each call adds one editable top-level item. Use **Undo** to remove it in one step.

1. Run `get_canvas_catalog` with `{"kind":"recipe","query":"Pacific Air"}` to search the editor’s Recipes. For components, try `{"kind":"component","query":"heading"}`. Supply a result ID as `id` to inspect it.
2. Select `add_canvas_item`, paste `{"id":"recipe:templates:pacific-air-boarding-pass"}` and click **Run tool**. For a single heading, use `{"id":"component:Heading","text":"Tokyo"}`.
3. Check **Output** for `pageId`, `frameId` and `nodeId` or an error message. Run `get_canvas_tree` to inspect the outline without property values or media.

For a custom layout, paste this example into `validate_canvas_tree`. It checks the components, properties and slots without changing the canvas. If it returns `valid: true` and you want to add the layout, run `insert_canvas_tree` with the same input.

```json
{
  "tree": {
    "type": "VStack",
    "props": { "space": "var(--space-300)" },
    "children": [
      { "type": "Badge", "props": { "text": "On time", "variant": "positive" } },
      { "type": "Heading", "props": { "text": "Melbourne to Tokyo", "size": "2" } },
      { "type": "Button", "props": { "text": "View boarding pass" } }
    ]
  }
}
```

Supply one root component. Redactd assigns fresh IDs and checks the complete tree before insertion. Use `props.slot` for named slots. Empty props and children can be omitted. Keep the tree within 250 nodes, 24 levels and 128 KiB. Use plain text, inline layout styles and HTTPS or site-relative paths for images.

Use `get_redactd_knowledge` for the Docs index, search by `query` or pass a topic ID as `topic`. The index links to Muibook’s [resources](https://muibook.com/resource-index.json) and [skill guides](https://muibook.com/skill-index.json). The canvas catalog reflects the version in this editor.

For layout guidance, call `get_redactd_component_knowledge` with `{"query":"sign-in form"}`. It uses the same Muibook rules as Generate. Leave the inputs empty to browse topics and examples, then request one with `{"topic":"tokens"}` or `{"example":"signupFlow"}`. The [Canvas for Muibook guide](https://muibook.com/skills/redactd-canvas-muibook/SKILL.md) also covers the separate MCP plugin.

The Muibook canvas and Theme builder offer `generate_colour`, `check_contrast`, `suggest_colour` and `generate_theme`. In **Workspaces → Muibook → Edit Theme → Theme builder**, run `apply_theme` with `{"brand":"Ocean","colour":"#008878"}` to replace the current draft. Review both previews and choose **Save theme** to keep it or **Cancel** to discard the draft. In demo mode, **Close** discards the draft.

-- space-300 --

### Design Loop

Start with a frame in Redactd, explore alternatives through the Redactd MCP plugin, then compare them on the canvas alongside the original. Design Loop uses simulated user and stakeholder perspectives. Treat the feedback as ideas to test with real people.

[Redactd MCP](https://github.com/michaeltrilford/RedactdMCP) • [Download the CLI](https://github.com/michaeltrilford/RedactdDesignLoopCLI) • [Watch the video](https://youtu.be/IQde4_es_Ls?si=W1ZQis5N0elIW5-r)

-- space-300 --

Design Loop is included in [Redactd MCP](#redactd-mcp). Install it once using the steps above. The [standalone CLI](https://github.com/michaeltrilford/RedactdDesignLoopCLI) still supports the command-line and folder workflow.

-- space-200 --

#### Choose a starting point

1. Open your design in Redactd. To return to a saved design, choose **More actions → Open from Cloud → Collections**, select the collection and choose **Open all**. You can skip saving a desktop file.
2. In **Design**, select the frame by its name. In the right panel, open **… → Copy JSON**. Selecting a nested component copies just that component.
3. Paste the JSON into a new chat in your connected AI app. Add the prompt below to the same message, then send it. You can also attach a Redactd component JSON file.

-- space-200 --

#### Try Crazy Eights

```prompt
Run Redactd Design Loop on the supplied JSON. Use all personas and explore eight distinct directions with Crazy Eights. Focus on how easily someone can find and complete the main action.

Keep the original as the baseline and use the components available in this design. Explain what changed in each direction, recommend the strongest one and save it as the final output. Give me the path to the complete design-loop-run folder.
```

For a smaller review, replace “eight distinct directions with Crazy Eights” with “one focused iteration” or “four alternatives”. You can request 1, 2, 4, 6 or 8 iterations. Choose user perspectives, stakeholder perspectives or both. Set the variation level to `safe`, `crazy` or `out of this world`.

-- space-200 --

#### Compare results on the canvas

1. Find the run folder at the path your AI app returned. By default, pasted JSON goes under `~/Redactd-Design-Loop/redactd-inline/`. File and project runs go under `Redactd-Design-Loop/<project>/` near the source.
2. In Redactd, drop the **whole folder** containing `run-manifest.json` onto an empty area of the canvas. Use **+** beside the page tabs first if you want a separate page for the review.
3. Press `1` to fit the page. In **Layers**, expand the **Design Loop** section to see the connected frames. Start with **Baseline**, follow the connections to each iteration and read the feedback beside it. **Selected output** appears when your AI app saves a final design.
4. Sign in and choose **More actions → Save to Cloud** to save all open pages together. Reopen the imported run under **Collections**. The **Design Loops** tab lists runs saved separately by the earlier workflow.

Design Loop needs the design JSON to start a run. A Cloud file name alone won’t load it. When available, PNG previews are in the `previews` folder. To try a single design outside the canvas, open the [preview renderer](https://redactd.xyz/design-loop-preview?chrome=1).

-- space-300 --

### Production Import

Press `\` then `I` in the default Muibook workspace to browse the sample collection. Choose a page to open it on the canvas. The examples are bundled with Redactd Pro.

Other workspaces show a **Live Import** overview. The current dialog does not let you connect a new hosted collection or enter an API key. The examples below show how the page index and component trees fit together.

-- space-200 --

#### Folder Structure

```text
Redactd/
  pages.json
  pages/
    pricing.json
```

The collection file points to hosted page JSON files. Each page JSON file should contain a valid Redactd canvas tree.

-- space-100 --

#### Index (pages.json)

```json
{
  "name": "Redactd",
  "pages": [
    {
      "id": "pricing",
      "title": "Pricing",
      "url": "/pages/pricing.json"
    },
    {
      "id": "dashboard",
      "title": "Dashboard",
      "url": "/pages/dashboard.json"
    }
  ]
}
```

-- space-200 --

#### Page Structure (pricing.json)

The `root` and `_Canvas` nodes are required scaffolding. Your authored UI lives under the canvas `children` array.

-- space-100 --

```json
{
  "id": "root",
  "type": "Root",
  "props": {},
  "children": [
    {
      "id": "canvas",
      "type": "_Canvas",
      "props": {},
      "children": [
        {
          "id": "unique_id_1",
          "type": "Container",
          "props": {
            "center": true,
            "size": "large"
          },
          "children": []
        }
      ]
    }
  ]
}
```

-- space-400 --

From there, each node follows the same tree contract Redactd uses everywhere:

- `type` maps to the component names available in your config
- `props` carries the properties for that component
- `children` contains nested elements when the component allows them

The structure is flexible. The important part is that node `type` values match the component names defined in your config.

-- space-200 --

#### HTML Structure Example

If you are working with an HTML-based system, the same tree shape still applies. The difference is that your component names map to semantic HTML elements and class-based styling hooks.

-- space-400 --

```json
{
  "id": "root",
  "type": "Root",
  "props": {},
  "children": [
    {
      "id": "canvas",
      "type": "_Canvas",
      "props": {},
      "children": [
        {
          "id": "unique_id_1",
          "type": "Div",
          "props": {
            "style": "margin-bottom: var(--space-700)",
            "class": "html-vstack html-card"
          },
          "children": [
            {
              "id": "unique_id_2",
              "type": "Paragraph",
              "props": {
                "text": "Hello World",
                "class": "html-paragraph",
                "style": "padding-block: var(--space-400)"
              },
              "children": []
            }
          ]
        }
      ]
    }
  ]
}
```

-- space-400 --

## Bring your own system

### Setup overview

Create a workspace to design with your own components. Start with one component and check that it renders correctly before adding the rest of the library.

- **renderer.json** maps component names to HTML tags and loads the JavaScript and CSS used in the canvas and exports.
- **components.json** defines the components, their properties and which children they accept.
- **compositions.json** adds reusable recipes.
- **guidelines.json** gives authors usage rules, accessibility notes and examples.
- **prompts.json** guides AI generation with your component constraints and sample layouts.

-- space-300 --

### Connect your design system with AI

On Free, start with a single Web Component. Redactd stores the workspace configuration. Your JavaScript and CSS can stay on your existing website or any public HTTPS host.

-- space-200 --

#### Start with the sample button

1. Sign in and open **Workspaces** from your avatar. Under **Your Design System**, enter a name, choose **Add**, then **Configure**. For an existing workspace, choose **… → Edit**.
2. In the **Renderer** and **Components** rows, use **… → Download Config**. Keep the originals as a backup and give Codex a copy of each file.
3. A new workspace includes a sample button. Look for **Button** in both files. `renderer.json` maps it to the `ds-button` tag. `components.json` gives it **Text** and **Variant** controls in the editor.

-- space-200 --

#### Prepare your component in Codex

Open your component project in Codex and paste the prompt below with the two files. If you’re starting from scratch, use an empty project. Codex can build a small status badge to demonstrate how a label and a colour change on the canvas.

```prompt
Help me connect one Web Component to Redactd Pro using the attached renderer.json and components.json. Follow the structure of the existing entries and preserve them.

Use a simple component from my project that has no business logic. If there isn’t one, build a ds-badge with a default slot for its label and a tone attribute with neutral and success options. Test that changes to attributes and slotted content appear without a reload.

Prepare browser-ready JavaScript and any CSS. Check for public HTTPS URLs I already use. If the files need hosting, walk me through using my existing site or a CDN. Ask before publishing anything and confirm the real URLs with me.

In renderer.json, check componentPrefix, map the component type to the registered tag in tagMap and add the hosted files to resources.js and resources.css. In the components.json array, define type, label, category, htmlTag, allowsChildren, props and any supported slots. Match the controls to the component’s API. For a default text slot, include a text control in props and add the component type to textComponents in renderer.json.

Validate both JSON files. Give me the two updated files and a short check I can do in the editor to confirm the component works.
```

-- space-200 --

#### Try it on the canvas

1. Return to the workspace configuration. For each file you updated, choose **… → Remove Config** and then **Upload Config** for its replacement. Check that both files are in place.
2. Activate the system in **Workspaces**, then choose **Editor**. Drag the component from **Components** onto the canvas.
3. For the badge, change **Text** to “Paid” and **Tone** to **Success**. The label and colour should change immediately. If the badge is missing, check that the [hosted files](#hosted-resources) load and the tag matches `tagMap`.

To grow your library, ask Codex to add another component to the same two files. Multiple tags can share one JavaScript bundle.

You can prepare these files in Codex without a plugin. [Redactd MCP](#redactd-mcp) uses the Model Context Protocol to help Codex build layouts. You still host your code and upload the two configurations yourself. Once you have a frame, try [Design Loop](#design-loop) to compare variations.

-- space-300 --

### Workspaces

Keep your files together so the team can review and update them as a set.

```bash
your-system/
  renderer.json
  components.json
  guidelines.json
  compositions.json
  prompts.json
```

-- space-200 --

#### Workspace uploads

On Free, start with `renderer.json` and `components.json`. The other files in this example describe recipes, usage guidance and AI prompts. You can leave them out when connecting your components.

To edit your configuration, open **Workspaces → … → Edit**. Download a backup of each file before replacing it.

-- space-200 --

#### Hosted resources

Add public HTTPS links in **Hosted Resources** during workspace setup or list them in `renderer.json`. JavaScript loads as a module by default. Choose **Load as classic script** for a script that needs it. Include any font stylesheets so the preview and export use the same typography.

Check that each link serves JavaScript or CSS directly and opens without signing in. Private buckets, local paths and package entry points that still need a bundler won’t load. If you use npm, ask Codex to bundle the package for the browser first.

-- space-300 --

### Frameworks

Make sure edits in the properties panel update your component immediately. Test a label, a visual property and any slotted content before adding more components.

- **Web Components** — host the JavaScript that registers your custom elements and any required stylesheets.
- **HTML with classes** — host your stylesheet and link it from the renderer configuration.

-- space-200 --

#### HTML

---

While not a framework, it is worth mentioning we support HTML without web components required, which can be seen as a demo workspace under Workspaces.

-- space-100 --

- ✅ Simply curate your CSS and host as a blob on Vercel or a similar tool
- ✅ Map relevant classes to your properties in the component file using the `text` and `curatedOptions` technique to allow users to switch between preselected or add additional classes

-- space-200 --

#### Angular

---

Areas to review in your codebase if you are looking to adopt Redactd and ensure your wrapped components react correctly when users adjust props

-- space-100 --

- ❌ **Zone.js:** Leaving `polyfills` empty in `angular.json` — always include `zone.js` in polyfills and set `keepPolyfills: true`
- ❌ **Bootstrap:** `bootstrapApplication(ShellComponent, appConfig)` drags in your entire app's dependency tree — use `createApplication()` instead for a clean injector
- ❌ **Single Bundle:** Default output produces multiple files — use `ngx-build-plus` with `singleBundle: true` and merge `polyfills.js` + `main.js` in a post-build script
- ❌ **Shadow DOM:** `ViewEncapsulation.Emulated` leaks styles and breaks slots — use `ViewEncapsulation.ShadowDom`
- ❌ **Slot Projection:** `<ng-content />` is static and won't react to external DOM mutations — use native `<slot>` tags with `ShadowDom` encapsulation
- ❌ **Change Detection:** `ChangeDetectionStrategy.OnPush` alone won't detect light DOM changes — implement `ngDoCheck` and call `cdr.markForCheck()`

-- space-200 --

#### React

---

Areas to review in your codebase if you are looking to adopt Redactd and ensure your wrapped components react correctly when users adjust props

-- space-100 --

- ❌ **Shadow DOM:** Not enabled by default in `@r2wc/react-to-web-component` — opt in explicitly when defining your custom element
- ❌ **Props:** React doesn't observe attribute changes natively — ensure `observedAttributes` is configured correctly in your wrapper
- ❌ **Events:** React's synthetic events don't bubble out of Shadow DOM — use native `CustomEvent` instead

-- space-200 --

#### Vue

---

Areas to review in your codebase if you are looking to adopt Redactd and ensure your wrapped components react correctly when users adjust props

-- space-100 --

- ✅ **Shadow DOM:** Enabled by default with `defineCustomElement`, styles are injected into the shadow root automatically
- ✅ **Slot Projection:** Works natively, closest to vanilla web components of the three frameworks
- ✅ **Reactivity:** Vue's reactivity system works well out of the box with fewest gotchas

-- space-200 --

#### Svelte

---

Areas to review in your codebase if you are looking to adopt Redactd and ensure your wrapped components react correctly when users adjust props

-- space-100 --

- ✅ **Shadow DOM:** Enabled by default when `customElement: true` is set in component options
- ❌ **Props:** Must explicitly declare props with `export let` for them to map to attributes automatically
- ❌ **Styles:** Scoped by default but global styles can leak in — audit styles when wrapping
- ✅ **Slots:** Work natively

-- space-300 --

### Layout helpers

The builder ships with built-in layout helpers (`Container`, `Stack`, `Responsive`) so teams can explore quickly from day one. These helpers are intentional: many systems do not have mature layout primitives yet. Use built-ins to prototype, then migrate patterns into your own design system components.

-- space-100 --

#### Guidance

- If built-in layout helpers are not required because you already have your own, you can toggle them off.
- Declare your own layout helpers in your `components.json` and use them in components/recipes.

When using your own system with our `Stack` component, map your spacing tokens into Redactd's expected variables across both touchpoints so spacing stays consistent in the builder and in exported output.

-- space-050 --

Renderer usage:

```css
--root-space-100: var(--myPrefix-space-100);
--root-space-200: var(--myPrefix-space-200);
/* ... */
```

Exporter usage:

```css
--space-100: var(--myPrefix-space-100);
--space-200: var(--myPrefix-space-200);
/* ... */
```

-- space-100 --

#### References

- [Mui Stack](https://github.com/michaeltrilford/muibook/tree/main/src/components/mui-stack)
- [Mui Container](https://github.com/michaeltrilford/muibook/tree/main/src/components/mui-container)
- [Mui Responsive](https://github.com/michaeltrilford/muibook/tree/main/src/components/mui-responsive)
- [MIT License](https://github.com/michaeltrilford/muibook/blob/main/LICENSE)

-- space-400 --

## Configuration reference

### Renderer

Controls how your workspace renders and exports. Create `renderer.json` and upload it via the Workspace config uploader. This file is required. `htmlTemplate` is optional. If set, the exporter uses your full HTML template and replaces placeholders. If not, it generates a default HTML shell from `renderer.json`.

-- space-200 --

#### Config Overview

-- space-100 --

-- table-columns-1fr-2fr --

| Field              | Purpose                                                         |
| ------------------ | --------------------------------------------------------------- |
| `componentPrefix`  | The tag prefix for export → `duet-`                             |
| `title`            | Used in the exported HTML `<title>`                             |
| `filename`         | Export file name (without extension)                            |
| `rootCanvasLight`  | Canvas background for light mode                                |
| `rootCanvasDark`   | Canvas background for dark mode                                 |
| `palette`          | Curated Surface, Colour and Space choices for canvas controls   |
| `rootFontSize`     | Base font size for export and preview                           |
| `rootFontFamily`   | Font stack for export and preview                               |
| `textComponents`   | Component types treated as text for editing                     |
| `tagMap`           | Maps component types to web component tags                      |
| `htmlElementsOnly` | Lets your system tag map win over the default web component map |
| `bodyStyle`        | Optional inline styles applied to the exported `<body>`         |
| `debugExclude`     | Optional list of component types to exclude from debug overlay  |

-- space-200 --

#### Renderer Config

---

Example `renderer.json` upload with the optional `htmlTemplate` and `bodyStyle`.

-- space-100 --

```json
{
  "componentPrefix": "mui-",
  "title": "MUI Export",
  "filename": "mui-ui-export",
  "rootCanvasLight": "#ffffff",
  "rootCanvasDark": "#000000",
  "rootFontSize": "62.5%",
  "rootFontFamily": "system-ui, sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji'",
  "htmlElementsOnly": false,
  "textComponents": ["Button", "Link", "Heading", "Body"],
  "debugExclude": ["Badge", "Icon"],
  "tagMap": {
    "Button": "mui-button",
    "Input": "mui-input",
    "Select": "mui-select",
    "Heading": "mui-heading",
    "Body": "mui-body",
    "Card": "mui-card",
    "CardHeader": "mui-card-header",
    "CardBody": "mui-card-body",
    "CardFooter": "mui-card-footer"
  },
  "bodyStyle": "margin: 0; background: var(--root-canvas-light);",
  "htmlTemplate": "<!DOCTYPE html>\\n<html lang=\\\"en\\\" data-theme=\\\"{{THEME}}\\\">\\n<head>\\n  <meta charset=\\\"UTF-8\\\">\\n  <meta name=\\\"viewport\\\" content=\\\"width=device-width, initial-scale=1.0\\\">\\n  <title>{{TITLE}}</title>\\n  {{CDN_CSS}}\\n  {{CDN_JS}}\\n  {{INLINE_STYLES}}\\n</head>\\n<body style=\\\"{{BODY_STYLE}}\\\">\\n  {{BODY_CONTENT}}\\n  {{THEME_TOGGLE_SCRIPT}}\\n</body>\\n</html>"
}
```

-- space-200 --

#### Canvas palette

Curate the choices your users see in the canvas background and gap menus with `palette` in `renderer.json`. Muibook uses this same setup; BYO workspaces supply their own lists rather than inheriting Muibook tokens. Choices are explicit, not inferred from component properties or token names.

Merge these fields into your existing renderer configuration:

```json
{
  "rootCanvasLight": "var(--brand-background-light)",
  "rootCanvasDark": "var(--brand-background-dark)",
  "palette": {
    "surfaces": [
      { "label": "Primary background", "value": "var(--surface)" },
      { "label": "Raised surface", "value": "var(--surface-elevated-100)" }
    ],
    "colours": [
      { "label": "White", "value": "var(--white)" },
      { "label": "Light grey", "value": "color-mix(in oklab, var(--grey) 16%, var(--white))" },
      { "label": "Black 10%", "value": "color-mix(in oklab, var(--black) 10%, transparent)" }
    ],
    "spacing": [
      { "label": "Small", "value": "var(--space-200)" },
      { "label": "Medium", "value": "var(--space-400)" }
    ]
  }
}
```

Use your own token names and load their CSS through workspace **Resources**. Each `label` is the readable menu text; each `value` is the CSS value applied to the design. CSS variable references remain linked to your system and follow its theme definitions. Surface choices can reference semantic backgrounds or foundational colours—your configuration decides.

- **Surface:** App background appears first when the current theme has `rootCanvasLight` or `rootCanvasDark` configured. It uses `var(--root-canvas)`. Your `surfaces` entries follow in their configured order.
- **Colour:** Shows your `colours` entries. Muibook curates white, black, greys and white/black alpha tokens here.
- **Custom:** Always available for a custom colour; no token list is required.
- **Space:** Shows your `spacing` entries in the Gap menu. Custom numeric spacing remains available.

Omit a list or use `[]` to hide its tab when it has no choices. Surface can still appear for a configured App background. **Transparent** remains a built-in background option. A blank selection means the current value is not selected in that tab; choosing a colour or surface replaces the previous background rather than layering both.

-- space-200 --

#### HTML Only Systems

---

Use `htmlElementsOnly: true` when your system is intentionally built around native HTML tags and class-based styling instead of web components.

-- space-100 --

This mode is intended for systems where `tagMap` should resolve to tags like `div`, `span`, `p`, `a`, `button`, `img`, and other semantic HTML elements. It is a good fit for:

- plain HTML + CSS design systems
- semantic content systems
- CDN-hosted stylesheets that define your whole visual language with classes

-- space-100 --

It is **not recommended** to mix HTML-only primitives and web components at scale in the same system. Small utility wrappers like `Div` and `Span` are fine, but once your system is primarily native HTML and classes, keep the tag map consistently HTML-first.

-- space-100 --

If you are using a purely HTML and class-based system over CDN, turn on `htmlElementsOnly` so your renderer and exporter use your native tag mappings instead of the default web component tag map.

-- space-100 --

Example:

```json
{
  "componentPrefix": "",
  "htmlElementsOnly": true,
  "title": "HTML Foundations",
  "filename": "html-foundations-export",
  "rootCanvasLight": "#f4efe6",
  "rootCanvasDark": "#16110f",
  "rootFontSize": "100%",
  "rootFontFamily": "\"Iowan Old Style\", \"Palatino Linotype\", Georgia, serif",
  "textComponents": [
    "Paragraph",
    "Span",
    "Label",
    "Strong",
    "Emphasis",
    "Small",
    "Heading1",
    "Heading2",
    "Heading3",
    "Heading4",
    "Heading5",
    "Heading6",
    "Quote",
    "DefinitionTerm",
    "DefinitionDetail",
    "Legend",
    "Option",
    "ListItem",
    "Link",
    "Button"
  ],
  "tagMap": {
    "Div": "div",
    "Span": "span",
    "Paragraph": "p",
    "Heading1": "h1",
    "Heading2": "h2",
    "Heading3": "h3",
    "Link": "a",
    "Button": "button",
    "Image": "img"
  },
  "resources": {
    "js": [],
    "css": ["https://example.com/system.css"]
  }
}
```

-- space-100 --

Use `htmlTemplate` to bring your own document shell and theme handling while still letting the builder inject content and exports.

-- space-100 --

Use `bodyStyle` when you want lightweight control over the exported `<body>` without editing the full template.

-- space-200 --

#### Supported Placeholders

---

`{{BODY_CONTENT}}`, `{{CDN_CSS}}`, `{{CDN_JS}}`, `{{TITLE}}`, `{{INLINE_STYLES}}`, `{{THEME}}`, `{{THEME_TOGGLE_SCRIPT}}`

-- space-200 --

#### Typography

---

- `rootFontSize`: Base font size for export (e.g., `62.5%`).
- `rootFontFamily`: Font stack used in export.
- `resources`: Make sure your font CSS is included here if you rely on custom fonts.

-- space-300 --

### Components

Define component metadata, behaviors, and constraints here. This section covers naming conventions and the core options the builder and renderer rely on. Upload your `components.json` via the Workspace config uploader. Component registry fields used by the builder and renderer.

-- space-100 --

-- table-columns-1fr-2fr --

| Field                | Purpose                                                 |
| -------------------- | ------------------------------------------------------- |
| `type`               | Component type key                                      |
| `label`              | Human-friendly name                                     |
| `category`           | Group your components in the Navigation                 |
| `htmlTag`            | Web component tag                                       |
| `displayMode`        | Layout hint for renderer                                |
| `dropAffordanceAxis` | Change direction of drag-and-drop affordance indicators |
| `canvasActions` | Optional controls for the selected component in the canvas toolbar |
| `allowsChildren`     | Whether it can contain children                         |
<!-- layout-options:start -->
| `showEmptyBounds` | Optional: show empty canvas styling for a layout until it contains content. Defaults to `false`. |
| `outlinePosition` | Optional: `"inside"` keeps editor hover, focus and selection outlines inside layout bounds; `"outside"` uses normal placement. Independent of empty styling. |
<!-- layout-options:end -->
| `slots`              | Named slots, allowed types, and exclusions              |
| `props`              | Editable props in the property panel                    |
| `isComposite`        | Whether it uses a predefined tree                       |
| `compositeTree`      | The predefined tree if composite                        |
| `hidden`             | Hide from palette                                       |

-- space-100 --

Most components can keep defaults (`displayMode: block`, `dropAffordanceAxis: vertical`). Use the table below as the source of truth for naming and conventions.

-- space-200 --

#### Canvas actions for your own library

Add `canvasActions` next to `props` on a component in `components.json`. Actions operate on the live preview. They do not set exported props or create undo entries. The toolbar also shows them when a selected frame or fragment contains a single top-level component.

```json
{
  "type": "Disclosure",
  "htmlTag": "acme-disclosure",
  "label": "Disclosure",
  "category": "content",
  "allowsChildren": true,
  "props": {},
  "canvasActions": [
    {
      "label": "Open",
      "method": "expand",
      "activeLabel": "Close",
      "activeMethod": "collapse",
      "state": { "attribute": "expanded" }
    }
  ]
}
```

- Use your Web Component’s public method names. Omit `activeMethod` to reuse a single toggle method. An action such as `{"label":"Next","method":"next"}` needs no state. Missing methods are hidden.
- `state` checks attribute presence. To check an exact string, use `{"attribute":"aria-expanded","value":"true"}`. Add `"selector":"[aria-expanded]"` to read a descendant, and `"shadow":true` to search the component’s open shadow root.
- For a boolean attribute alone, use `{"label":"Open","activeLabel":"Close","toggleAttribute":"open"}` instead of a method.
- Set `passEvent` to `true` for a method that expects the toolbar click event. For tab or carousel navigation, `"step":{"items":"acme-tab","direction":1,"argument":"index"}` passes the next item’s zero-based index relative to the item marked `active`. Use `-1` for previous and `"element"` to pass the item itself.

#### Config Options Deep Dive

---

These fields define how the component is named, rendered, and constrained in the builder. Use them to keep JSON templates, registry, and renderer aligned.

- Naming: `type`, `htmlTag`, `label`, `category`
- Structure: `slots`, `parentAttributes`, `childAttributes`, `contextAttributes`
- Rendering: `displayMode`, `dropAffordanceAxis`, `props`

-- space-100 --

-- table-columns-190px-1fr-1fr --

| Field                           | Convention                                                                                                | Usage                                                                                 |
| ------------------------------- | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| `type`                          | PascalCase and matches the component registry name                                                        | `Button` `CardBody` `ListItem`                                                        |
| `htmlTag`                       | kebab-case tag with your system prefix                                                                    | `mui-button` `duet-list-item`                                                         |
| `label`                         | Human-friendly title (matches `type` without prefix)                                                      | `Button` `Card Body` `List Item`                                                      |
| `category`                      | Lowercase bucket                                                                                          | `layout` `content` `inputs` `actions` `navigation` `feedback` `layout-helpers` `text` |
| `props` keys                    | camelCase                                                                                                 | `visualLevel` `rootFontSize`                                                          |
| `slots` keys                    | lowercase slot names; `allowedTypes` uses component `type` names; `notAllowedTypes` blocks specific types | `default` `before` `after`                                                            |
| `parentAttributes` keys         | slot names mapped to host attributes                                                                      | `before` → `has-before`                                                               |
| `childAttributes` `types`       | component `type` names; host attributes in kebab-case                                                     | `CardBody` `has-card-slat-group`                                                      |
| `childAttributes` `whenSibling` | sibling component `type` names required for the rule                                                      | `CardHeader`                                                                          |
| `childAttributes` `unlessTypes` | exclusion `type` names that block a matched rule                                                          | `Table` (skip `inner-space` on `CardBody`)                                            |
| `contextAttributes`             | parent-context/position/prop rules mapped to host attributes                                              | `Dropdown` child button → `dropdown-slot-first`                                       |
| `displayMode`                   | CSS display values                                                                                        | `block` `inline` `inline-flex` `flex`                                                 |
| `dropAffordanceAxis`            | drag affordance axis direction                                                                            | `vertical` `horizontal` `auto`                                                        |

-- space-200 --

#### Property Inputs

---

Property inputs follow the shape you define in `props`. When you provide curated options, the editor renders a select. When you leave it open-ended, it renders a text or number input. Both support a **Custom** toggle and a **Clear** action so teams can move fast without breaking consistency.

-- space-100 --

Content writers can also encode intent here. Use labels, option names, and defaults to steer tone, highlight impact content, and guide real usage without adding more UI.

-- space-200 --

#### Div/Span Primitives

---

If you want lightweight wrappers in recipes, register `Div` and `Span` as components and map them to plain tags. This is useful when composing web components that need utility wrappers.

-- space-100 --

##### Register Common Elements

```json
[
  {
    "htmlTag": "div",
    "type": "Div",
    "label": "Div",
    "category": "layout",
    "displayMode": "block",
    "allowsChildren": true,
    "slots": {
      "default": { "multiple": true, "allowedTypes": [] }
    },
    "props": {
      "style": {
        "type": "text",
        "label": "Styles",
        "default": ""
      }
    }
  },
  {
    "htmlTag": "span",
    "type": "Span",
    "label": "Span",
    "category": "content",
    "displayMode": "inline",
    "allowsChildren": false,
    "slots": {},
    "props": {
      "text": {
        "type": "text",
        "label": "Text",
        "default": "Text"
      },
      "style": {
        "type": "text",
        "label": "Styles",
        "default": ""
      }
    }
  }
]
```

-- space-100 --

##### Use Common Elements

```json
{
  "type": "duet-definition-list-item",
  "props": {},
  "children": [
    {
      "type": "Div",
      "props": {
        "style": "display: flex; gap: var(--space-200); padding: var(--space-100);"
      },
      "children": [
        {
          "type": "Span",
          "slot": "label",
          "props": { "text": "Label" },
          "children": []
        },
        {
          "type": "Span",
          "slot": "value",
          "props": { "text": "Value" },
          "children": []
        }
      ]
    }
  ]
}
```

-- space-200 --

#### Drop Affordance Axis

---

Use `dropAffordanceAxis` as a component-level config flag (like `displayMode`) to control the drag reorder indicator direction.

- `horizontal`: left/right affordances
- `vertical`: top/bottom affordances
- `auto`: resolves to vertical

For local testing, `HStack` and `Grid` now set `dropAffordanceAxis: "horizontal"` in component config.

-- space-400 --

```json
{
  "htmlTag": "duet-grid",
  "type": "Grid",
  "label": "Grid",
  "displayMode": "block",
  "category": "layout",
  "dropAffordanceAxis": "horizontal",
  "allowsChildren": true,
  "slots": {
    "default": { "multiple": true, "allowedTypes": [] }
  },
  "props": {
    "gridTemplate": {
      "type": "select",
      "label": "Grid Template",
      "options": ["small", "medium", "large", "two-columns", "three-columns"],
      "default": "small"
    },
    "direction": {
      "type": "select",
      "label": "Direction",
      "options": ["horizontal", "vertical"],
      "default": "horizontal"
    },
    "space": {
      "type": "text",
      "label": "Space",
      "default": "var(--space-300)"
    }
  }
}
```

-- space-300 --

### Compositions

Compositions are prebuilt recipes that bundle multiple components
into a ready‑to‑use layout. Use them for “starter” variants like `EmptyStates`, `Lists`
so users can drop in a complete pattern and tweak it.

-- space-400 --

```json
[
  {
    "id": "prebuilt-list",
    "label": "List",
    "description": "List with starter items",
    "tree": {
      "id": "list_root",
      "htmlTag": "duet-list",
      "type": "List",
      "props": {},
      "children": [
        {
          "id": "list_item_1",
          "htmlTag": "duet-list-item",
          "type": "ListItem",
          "props": { "text": "List item" }
        },
        {
          "id": "list_item_2",
          "htmlTag": "duet-list-item",
          "type": "ListItem",
          "props": { "text": "List item" }
        }
      ]
    }
  }
]
```

-- space-300 --

### Guidelines

Guidelines set **guard rails** and usage guidance that appear in the Guidelines panel. Use them to communicate intent,
accessibility notes, and do/don’t rules.

-- space-400 --

**What you can include:**

- `usage.list` — quick usage tips
- `rules` — do/don’t guard rails
- `accessibility` — notes for designers + engineers
- `guides`, `figma`, `storybook` — external references

-- space-400 --

```json
{
  "components": {
    "Paragraph": {
      "title": "Paragraph",
      "description": "Paragraphs are used for blocks of text content.",
      "guides": ["https://www.duetds.com"],
      "figma": ["https://figma.com/file/your-file"],
      "storybook": ["https://storybook.example.com/?path=/docs/paragraph"],
      "anatomy": {
        "description": "Anatomy diagram for the component.",
        "image": "https://example.com/paragraph-anatomy.png"
      },
      "variants": {
        "items": [
          {
            "key": "default",
            "title": "Default",
            "description": "Standard paragraph style.",
            "image": "https://example.com/paragraph-variant-default.png"
          }
        ]
      },
      "usage": {
        "list": [
          "When you need to display blocks of text.",
          "Split content into paragraphs for readability."
        ]
      },
      "accessibility": {
        "designerList": ["Helps assistive tech users jump between paragraphs."]
      },
      "rules": [
        {
          "heading": "When to use",
          "doContent": [{ "description": "Use for blocks of text content." }],
          "dontContent": [{ "description": "Don’t use for section headings." }]
        }
      ]
    }
  }
}
```

-- space-300 --

### Prompts

Use the same component names and property keys as your registry, including capitalisation. Give the model a short task in `systemPrompt`, describe the output in `rules` and list the allowed properties and children in `components`. Include a valid tree in `examples` to show how those rules work together.

-- space-200 --

#### Example prompt configuration

This example lets the model place a heading and a button inside a container. Replace the names and properties with your own before using it.

```json
{
  "systemPrompt": "Build a layout using the listed components.",
  "rules": {
    "output": "Return one JSON tree.",
    "nodeShape": {
      "type": "Use the exact component name.",
      "id": "Give each node a unique ID.",
      "props": "Use only the listed properties.",
      "children": "Use an empty array for a leaf."
    }
  },
  "components": {
    "Container": {
      "props": ["size", "center"],
      "childrenAllowed": true
    },
    "Heading": {
      "props": ["text", "level"],
      "childrenAllowed": false
    },
    "Button": {
      "props": ["text", "variation"],
      "childrenAllowed": false
    }
  },
  "examples": {
    "startScreen": {
      "type": "Container",
      "id": "start",
      "props": { "size": "small", "center": true },
      "children": [
        {
          "type": "Heading",
          "id": "start-title",
          "props": { "text": "Space race", "level": "1" },
          "children": []
        },
        {
          "type": "Button",
          "id": "start-button",
          "props": { "text": "Play" },
          "children": []
        }
      ]
    }
  }
}
```

-- space-300 --

### Advanced features

These are builder-only enhancements that keep the experience intentional and consistent as your system grows.

-- space-200 --

#### Actions & Insights

---

Use these to tailor the builder experience with shortcuts and contextual guidance. Append a list item, add a panel, insert a sibling. Show quick stats like carousel panel count or list item count.

-- space-200 --

#### Quick Actions

---

These actions are one-click helpers shown in the property header. They let users append common child or sibling components without manually building the structure each time.

-- space-100 --

```json
{
  "quickActions": [
    {
      "type": "add-child",
      "label": "Add Item",
      "childType": "ListItem",
      "defaultProps": { "text": "List item" }
    }
  ]
}
```

-- space-100 --

**Action fields**

- `type`: Action type (`add-child`, `add-sibling`)
- `label`: Button text shown in the UI
- `childType`: Component type to insert
- `defaultProps`: Optional defaults applied to the inserted node

-- space-200 --

#### Quick Insights

---

`quickInsights` in workspace JSON uses a string key that maps to a built-in insight function. The result renders in the selected component’s property header and updates from the live tree context.

-- space-100 --

```json
{ "quickInsights": "listItemCounter" }
```

-- space-100 --

**Built-in keys**

- `listItemCounter` → `Items: N` for `List`
- `listItemPosition` → `Item X of N` for `ListItem`
- `tabBarCounter` → `Tabs: N` for `TabBar`
- `tabIndexDisplay` → `Tab X of N` for `TabItem`
- `panelCounter` → `Panel X of N` for `CarouselPanel`

-- space-200 --

#### Iframe CDN CSS Overrides

---

You can inject extra CDN CSS into the builder iframe using Workspace **Resources** (`css` entries in renderer config). This is useful for inspect-mode-only tuning without changing component source code. A practical pattern is targeting `[data-debug-layout]` wrappers so drag/drop affordances are clearer.

Example: ensure small text components keep enough width in inspect mode so drop indicators are visible.

-- space-100 --

```css
/* Loaded via renderer.resources.css (CDN or hosted stylesheet) */
[data-debug-layout] mui-body {
  min-width: 8rem;
}
```

This gives you a controlled customization layer to fine-tune component behavior in the tool while keeping production component APIs unchanged.

-- space-200 --

#### Property Mapping

---

Keep a canonical prop shape in your component config, but allow light alias mapping during import/generation so AI output is more resilient.

- Use canonical keys in `components.json` (e.g. `Heading.props.text`).
- Add normalization aliases in your import/generate path (e.g. `title` -> `text`) to recover from model drift.
- Keep export output canonical so downstream usage stays consistent.

-- space-100 --

```json
{
  "type": "Heading",
  "props": {
    "text": "Section Title"
  }
}
```

-- space-100 --

```json
{
  "type": "SmartCard",
  "props": {
    "bg-image": "https://site.com/image.png",
    "bg-color": "color-mix(in oklab, var(--blue) 78.6%, var(--white))",
    "logo-height": 56
  }
}
```

-- space-200 --

#### Style curation

---

Define `curatedOptions` on a component’s `style` property to offer styles authors can combine. For example, a heading can fill the available width and centre its text. Adding a different alignment replaces the previous alignment and keeps the width.

Use `curatedOptionLabels` to give each choice a readable name. The keys must match the CSS strings in `curatedOptions` exactly.

-- space-100 --

```json
{
  "props": {
    "style": {
      "type": "text",
      "label": "Styles",
      "curatedOptions": [
        "text-align: center",
        "text-align: left",
        "width: 100%"
      ],
      "curatedOptionLabels": {
        "text-align: center": "Centre text",
        "text-align: left": "Align text left",
        "width: 100%": "Fill width"
      },
      "default": "",
      "placeholder": "e.g. width: 100%;"
    }
  }
}
```

-- space-300 --

### Optional mapping

If you’re building your web component system or open to new structure, this layer adopts the Muibook approach and standardizes architecture over time. It enables dynamic slots based on child components, so the UI can respond to what’s added.

-- space-200 --

#### Theme Alignment

---

For the best light and dark preview parity, align your system to data-theme="light" and data-theme="dark". The renderer and exports expect those values so previews, canvas colors, and exports stay consistent across modes. This keeps the builder and exported HTML aligned and makes theme toggling predictable.

-- space-100 --

```html
<!-- Light -->
<html data-theme="light"></html>

<!-- Dark -->
<html data-theme="dark"></html>
```

-- space-100 --

If your system uses different theme names, you can still align by using `htmlTemplate` with `{{THEME}}` and mapping your selectors to that output. Keep preview and export on the same theme contract to avoid drift.

We do not ship brand-specific theme mappings by default, but this is straightforward to add through your template and theme script conventions.

-- space-100 --

```json
{
  "htmlTemplate": "<html data-theme=\"{{THEME}}\">...</html>"
}
```

-- space-200 --

#### Attributes

---

Redactd is intentionally flexible: map your own architecture through JSON config, and the builder will respect your system conventions.

For advanced systems, you can also map dynamic host-attribute behavior. This covers cases where parent layout or state should change when specific children are slotted.

In Web Components (Shadow DOM), this is often more reliable with attributes than class-only logic. It follows the same idea as CSS `:has()`, which is to react to structure, but in a Shadow DOM-friendly way. In practice: “if this slot or type exists, set this host attribute,” so behavior stays consistent across preview, builder, and export.

- `parentAttributes`: Map of slot name -> host attribute (e.g. `before: "has-before"`)
- `childAttributes`: Rules that derive host attributes from child types
- `contextAttributes`: Rules that derive attributes from parent context, sibling position, or prop state

If your components don’t change layout based on specific children, you can omit these.

We aim to provide generic options you can adopt in your own system. If this approach does not cover a pattern you need, share feedback and we can add more global options over time.

-- space-200 --

#### Parent Attributes

---

Derived from slot names on children. E.g. slotted `<my-icon slot="before" />` sets `has-before` on the parent `<my-button />`.

-- space-400 --

-- table-columns-140px-1fr-1fr-1fr --

| Component                                                                                | Host Attr                              | Map                    | Config Key                    |
| ---------------------------------------------------------------------------------------- | -------------------------------------- | ---------------------- | ----------------------------- |
| [Button](https://github.com/michaeltrilford/muibook/tree/main/src/components/mui-button) | `has-before`, `has-after`, `icon-only` | host attr → config key | `before`, `after`, `iconOnly` |
| [Chip](https://github.com/michaeltrilford/muibook/tree/main/src/components/mui-chip)     | `has-before`, `has-after`              | host attr → config key | `before`, `after`             |
| [Link](https://github.com/michaeltrilford/muibook/tree/main/src/components/mui-link)     | `has-before`, `has-after`, `icon-only` | host attr → config key | `before`, `after`, `iconOnly` |

-- space-100 --

##### Usage

```ts
parentAttributes: {
  before: 'has-before',
  after: 'has-after',
  iconOnly: 'icon-only',
}
```

-- space-200 --

#### Child Attributes

---

Child types (nested match). Child rows indicate which child type triggers the attribute on the parent. Use `whenSibling` to require a specific sibling (e.g. apply `inner-space-top` only when `CardHeader` is present).

-- space-100 --

-- table-columns-140px-1fr-1fr --

| Component                                                                                                   | Dynamic Attributes                          | Trigger                                                     |
| ----------------------------------------------------------------------------------------------------------- | ------------------------------------------- | ----------------------------------------------------------- |
| [CardBody](https://github.com/michaeltrilford/muibook/tree/main/src/components/mui-card/body)               | `<foo` `inner-space` `inner-space-top` `/>` | Add `CardBody` into `Card` & When paired with `CardHeader`. |
| [↳ SlatGroup](https://github.com/michaeltrilford/muibook/tree/main/src/components/mui-slat/group)           | `<foo` `has-card-slat-group` `/>`           | Place `SlatGroup` anywhere inside `CardBody`.               |
| [↳ AccordionBlock](https://github.com/michaeltrilford/muibook/tree/main/src/components/mui-accordion/block) | `<foo` `has-accordion-slat-group` `/>`      | Place `AccordionBlock` anywhere inside `CardBody`.          |
| [CardFooter](https://github.com/michaeltrilford/muibook/tree/main/src/components/mui-card/footer)           | `<foo` `inner-space` `/>`                   | Add `CardFooter` into `Card`.                               |
| [↳ ButtonGroup](https://github.com/michaeltrilford/muibook/tree/main/src/components/mui-button-group)       | `<foo` `has-button-group` `/>`              | Place `ButtonGroup` anywhere inside `CardFooter`.           |

-- space-200 --

#### Context Attributes

---

Context attributes handle cases where slot/child rules are not enough, for example:

- parent context (`Button` inside `Dropdown`)
- sibling position (`first` `middle` `last`)
- stateful host props (e.g. prompt error or notes state)

Use these when attribute behavior depends on where the component is rendered, not only what is slotted inside it.

-- space-100 --

-- table-columns-140px-1fr-1fr --

| Component                                                                                                 | Dynamic Attributes                                                                               | Trigger                                                                                                |
| --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------ |
| [Button](https://github.com/michaeltrilford/muibook/tree/main/src/components/mui-button)                  | `dropdown-slot` `dropdown-slot-first` `dropdown-slot-last`                                       | Place `Button` inside `Dropdown` default slot, then apply by position (`first` / `middle` / `last`).   |
| [Button](https://github.com/michaeltrilford/muibook/tree/main/src/components/mui-button)                  | `alert-slot` `alert-positive-slot` `alert-info-slot` `alert-warning-slot` `alert-attention-slot` | Place `Button` inside `Alert`; variant-specific attrs are derived from parent `Alert` variant.         |
| [AccordionBlock](https://github.com/michaeltrilford/muibook/tree/main/src/components/mui-accordion/block) | `card-slot` `first-child` `last-child`                                                           | Place `AccordionBlock` inside `Card` / `CardBody`; first/last derived from sibling position.           |
| [Prompt](https://github.com/michaeltrilford/muibook/tree/main/src/components/mui-prompt)                  | `has-error`                                                                                      | Set prompt `error-message` prop to a truthy value.                                                     |
| [Row](https://github.com/michaeltrilford/muibook/tree/main/src/components/mui-table/row)                  | `in-card`                                                                                        | Place `Row` under any `Card` / `CardBody` ancestor (direct or nested, including table/group wrappers). |
| [Rule](https://github.com/michaeltrilford/muibook/tree/main/src/components/mui-rule)                      | `in-card` `in-form-section` `in-dialog` `in-drawer`                                              | Place `Rule` inside those container components.                                                        |
| [SlideFrame](https://github.com/michaeltrilford/muibook/tree/main/src/components/mui-slide-frame)         | `notes-visible`                                                                                  | Set `notes-open` prop to a truthy value.                                                               |

-- space-100 --

##### Usage

```ts
contextAttributes: [
  {
    attr: 'dropdown-slot',
    whenParentType: ['Dropdown'],
    whenNodeSlot: ['default'],
  },
  {
    attr: 'dropdown-slot-first',
    whenParentType: ['Dropdown'],
    whenNodeSlot: ['default'],
    whenIndex: 'first',
  },
  {
    attr: 'dropdown-slot-last',
    whenParentType: ['Dropdown'],
    whenNodeSlot: ['default'],
    whenIndex: 'last',
  },
];
```

-- space-100 --

Supported rule keys:

- `whenParentType`: apply only when direct parent matches component type(s)
- `whenAncestorType`: apply when any ancestor matches component type(s)
- `whenNodeSlot`: apply only when current node is in slot(s) (`default` is supported)
- `whenIndex`: `first` `middle` `last` `single` `not-first` `not-last`
- `whenPropTruthy`: apply when node prop(s) have truthy value
- `whenParentPropEquals`: apply when parent props match exact key/value pairs

-- space-200 --

#### Component Config

---

- When mapping `Parent` or `Child` web component attributes to the APP, follow the usage below.
- Add the config to the `components.json` file downloadable in Workspaces.

-- space-100 --

##### Parent Attrs in Duet

-- space-100 --

```json
{
  "htmlTag": "mui-button",
  "type": "Button",
  "label": "Button",
  "displayMode": "inline-flex",
  "category": "actions",
  "allowsChildren": true,
  "slots": {
    "before": { "multiple": true, "allowedTypes": ["Icon", "Badge"] },
    "after": { "multiple": true, "allowedTypes": ["Icon"] }
  },
  "parentAttributes": {
    "before": "has-before",
    "after": "has-after",
    "iconOnly": "icon-only"
  },
  "props": {
    "text": { "type": "text", "label": "Text", "default": "Button" },
    "variant": {
      "type": "select",
      "label": "Variant",
      "options": ["primary", "secondary"],
      "default": "primary"
    }
  }
}
```

-- space-100 --

##### Child Attr in Muibook

-- space-100 --

```json
{
  "htmlTag": "mui-card-body",
  "type": "CardBody",
  "label": "Card Body",
  "displayMode": "block",
  "category": "layout",
  "allowsChildren": true,
  "childAttributes": [
    { "attr": "inner-space", "types": ["*"], "descendant": false },
    {
      "attr": "inner-space-top",
      "types": ["*"],
      "whenSibling": ["CardHeader"]
    },
    {
      "attr": "has-card-slat-group",
      "types": ["SlatGroup"],
      "descendant": true
    },
    {
      "attr": "has-accordion-slat-group",
      "types": ["AccordionBlock"],
      "descendant": true
    }
  ],
  "slots": {
    "default": {
      "multiple": true,
      "allowedTypes": [],
      "notAllowedTypes": ["Responsive"]
    }
  },
  "props": {}
}
```

`allowedTypes` is inclusive. `notAllowedTypes` is an exclusion list that wins first, so you can allow broad nesting while blocking specific children like `Responsive` inside `Responsive`.

-- space-300 --

### Linked property controls

To let authors change two properties together, add `propertyLinks` to the component in `components.json`. Here a heading’s level and size use the same options.

```json
{
  "propertyLinks": [
    { "id": "heading-size", "props": ["level", "size"] }
  ]
}
```

Use two existing properties with compatible values. When their values match, the controls start linked. Detach them to change the visual size independently of the heading level. Linking them again copies the first value to the second. The canvas saves that choice per instance.

-- space-300 --

### Layout bounds and outlines

<!-- layout-guidance:start -->
Use the optional component-level boolean showEmptyBounds for layout shells such as containers, stacks and grids that need an empty canvas placeholder. Set it to true only when the component has no meaningful visible content of its own and is intended to hold children. Omit it (defaults to false) for content components such as text, buttons, images and cards with their own visible presentation. Do not enable it for every component with allowsChildren.
For layout shells whose editor outline should stay within the frame, set the component-level outlinePosition to "inside". Supported values are "inside" and "outside"; omitting it keeps normal outline placement. Use "inside" for containers, stacks and grids where an outer outline could spill beyond the frame. This applies to editor hover, focus and selection even when populated, independently of showEmptyBounds. It does not alter padding, dimensions, component borders or exported styles. Preserve explicit existing settings.
Empty styling remains while all descendants are also empty opted-in layout shells. Any content component, named-slot content or authored inline content removes it; removing that content restores it. Explicit frame backgrounds are preserved. This is editor-only empty styling, not a component prop or exported visual style. Preserve existing explicit choices when updating a configuration.
<!-- layout-guidance:end -->

The downloadable component examples include a content component with empty styling disabled and a Container with `showEmptyBounds: true` and `outlinePosition: "inside"`. Renderer examples demonstrate a curated Muibook palette and theme backgrounds using the bundled resource tokens. For your own system, replace these palette values, resources and tag mappings with your supplied tokens and components; omit categories you do not provide. Both example download locations and the setup AI attachment use the same examples.

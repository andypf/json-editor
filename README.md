# json-editor

A fast, embeddable JSON editor built with Web Components and TypeScript.

`@andypf/json-editor` is the editing counterpart to
[`@andypf/json-viewer`](https://github.com/andypf/json-viewer). It uses the same
visual language, the same themes and a familiar option set, but renders a
lazy, editable tree instead of a read-only view.

It requires a browser with Custom Elements v1 and Shadow DOM. Constructable
stylesheets are used when available, with a `<style>` fallback.

> Status: `1.0.0`. The public API follows semantic versioning.

![json-editor with the default-light theme](docs/editor-light.png)

## Features

- `<andypf-json-editor>` custom element with Shadow DOM. No runtime dependencies.
- Tree-based, inline editing of values and object keys.
- Multiline string editing with `Shift+Enter` for line breaks.
- Add, delete, duplicate and change the type of a node.
- Operation-based undo/redo with a configurable history size.
- JSON Pointer based API, `json-change` and `json-selection` events.
- Search across keys and values, including collapsed branches.
- Lazy rendering: collapsed subtrees are not materialized.
- Chunked rendering for large arrays and objects.
- Viewer-compatible themes and options.
- TypeScript types and a React wrapper.

## Install

```bash
npm install @andypf/json-editor
```

```js
import "@andypf/json-editor"
```

```html
<andypf-json-editor show-toolbar data='{"name":"test"}'></andypf-json-editor>
```

Or load the IIFE build directly:

```html
<script src="https://unpkg.com/@andypf/json-editor/dist/iife/index.js"></script>

<andypf-json-editor show-toolbar> { "name": "test", "items": [1, 2, 3] } </andypf-json-editor>
```

## Usage

### Attributes

```html
<andypf-json-editor
  indent="2"
  expanded="2"
  theme="monokai"
  show-toolbar
  show-data-types
  show-size
  expand-icon-type="arrow"
  readonly
></andypf-json-editor>
```

Boolean attributes follow standard HTML semantics: their presence enables the
option, `="false"` disables it. Removing an attribute resets it to the default.

### Properties

```js
const editor = document.querySelector("andypf-json-editor")

editor.data = { name: "test" }
editor.theme = "monokai"
editor.showToolbar = true
editor.expanded = 2
editor.readonly = false
```

Prefer properties for object values such as `data` and custom `theme` objects.

### React

```jsx
import JsonEditor from "@andypf/json-editor/react"

export function Example({ data }) {
  return <JsonEditor data={data} showToolbar expanded={2} />
}
```

## Options

| Option             | Type                                  | Default           | Description                                                                       |
| ------------------ | ------------------------------------- | ----------------- | --------------------------------------------------------------------------------- |
| `indent`           | number                                | `2`               | Indentation step used by the tree and by copied JSON.                             |
| `expanded`         | boolean \| number                     | `1`               | Initial expansion depth. `true` expands everything, `false` collapses everything. |
| `theme`            | string \| object                      | `"default-light"` | Name of a built-in theme or a custom base16 palette object.                       |
| `showDataTypes`    | boolean                               | `true`            | Show type badges such as `string`, `int`, `bool`.                                 |
| `showToolbar`      | boolean                               | `false`           | Show the toolbar with undo/redo, expansion, indentation and search.               |
| `expandIconType`   | `"arrow"` \| `"square"` \| `"circle"` | `"arrow"`         | Expand/collapse icon style.                                                       |
| `showCopy`         | boolean                               | `true`            | Show the per-row copy action.                                                     |
| `showSize`         | boolean                               | `true`            | Show item counts for objects and arrays.                                          |
| `showLink`         | boolean                               | `true`            | Render HTTP/HTTPS string values as links.                                         |
| `showLineBreaks`   | boolean                               | `false`           | Preserve line breaks in string values.                                            |
| `preserveExpanded` | boolean                               | `false`           | Keep manually expanded rows when `data` is replaced.                              |
| `expandEmpty`      | boolean                               | `true`            | Automatically expand empty objects and arrays.                                    |
| `copyWithKey`      | boolean                               | `false`           | Copy `"key": value` instead of just the value.                                    |
| `readonly`         | boolean                               | `false`           | Disable all editing interactions.                                                 |
| `enableUndo`       | boolean                               | `true`            | Record operations in the undo history.                                            |
| `maxUndoSteps`     | number                                | `200`             | Maximum number of undo steps.                                                     |
| `arrayChunkSize`   | number                                | `100`             | Number of children rendered per chunk.                                            |

## API

```js
// Data
editor.getData() // current JSON value
editor.setData(value) // replace the document and reset history
editor.getValue("/users/0/name")
editor.setValue("/users/0/name", "Ada")
editor.insert("/users/-", { name: "Grace" })
editor.removeValue("/users/0")
editor.renameKey("/users/0/name", "displayName")

// History
editor.undo()
editor.redo()

// View
editor.expandAll()
editor.collapseAll()
editor.expandTo("/users/0")
editor.select("/users/0/name")
editor.beginEdit("/users/0/name")

// Search
editor.search("ada")
editor.clearSearch()
```

Paths use JSON Pointer ([RFC 6901](https://datatracker.ietf.org/doc/html/rfc6901)).
The root is `""`, object properties are `/key`, array items are `/index`, and
`/-` appends to an array.

`editor.data = null` clears the document. To edit a literal root `null`, pass
the string `"null"`.

Values must be JSON-serializable. Functions, `undefined`, `NaN`, `Infinity`,
`Date` instances, class instances and circular structures are rejected with a
console warning. Re-assigning structurally identical JSON is a no-op, so it
does not clear the undo history.

`getData()` and the `data` getter return the live internal value. Treat it as
read-only; mutate through the editor API so that events and history stay
consistent.

## Events

All events bubble and are composed, so they cross the Shadow DOM boundary.

```js
editor.addEventListener("json-change", (event) => {
  const { operation, pointer, value, previous, data } = event.detail
  console.log(operation, pointer, value, previous, data)
})

editor.addEventListener("json-selection", (event) => {
  const { pointer, value } = event.detail
  console.log(pointer, value)
})
```

`json-change` operations: `update`, `insert`, `delete`, `rename`, `typechange`,
`undo`, `redo`, `reset`.

## Keyboard

| Key                          | Action                                                    |
| ---------------------------- | --------------------------------------------------------- |
| `ArrowUp` / `ArrowDown`      | Move selection.                                           |
| `ArrowRight`                 | Expand a container or move to its first child.            |
| `ArrowLeft`                  | Collapse a container or move to its parent.               |
| `Enter`                      | Edit a value, or toggle a container.                      |
| `Space`                      | Toggle a container.                                       |
| `F2`                         | Rename an object key.                                     |
| `Delete`                     | Delete the selected node.                                 |
| `+`                          | Add a child to a container.                               |
| `Escape`                     | Cancel editing or close a menu.                           |
| `Ctrl/Cmd+Z`                 | Undo.                                                     |
| `Ctrl/Cmd+Shift+Z`, `Ctrl+Y` | Redo.                                                     |
| `Tab` / `Shift+Tab`          | Commit and move to the next/previous value while editing. |

## Theming

![json-editor with the monokai theme](docs/editor-dark.png)

The editor uses the same base16 CSS variables as the viewer. All themes from
`@andypf/json-viewer` are available, plus custom palettes:

```js
import { availableThemes } from "@andypf/json-editor"

editor.theme = "monokai"
editor.theme = {
  base00: "#1e1e1e",
  base01: "#2d2d2d",
  base02: "#3d3d3d",
  base03: "#6d6d6d",
  base04: "#9d9d9d",
  base05: "#d4d4d4",
  base06: "#e4e4e4",
  base07: "#f4f4f4",
  base08: "#f07178",
  base09: "#f78c6c",
  base0A: "#ffcb6b",
  base0B: "#c3e88d",
  base0C: "#89ddff",
  base0D: "#82aaff",
  base0E: "#c792ea",
  base0F: "#ff9cac",
}
```

You can also import the theme helpers directly:

```js
import { availableThemes, themeStyles } from "@andypf/json-editor/themes"
```

## Performance

- Collapsed subtrees are not created in the DOM.
- Children are rendered in chunks (`arrayChunkSize`).
- Row interactions use event delegation instead of per-row listeners.
- Undo/redo stores inverse operations, not document snapshots.
- Indentation is a CSS variable, so changing it does not re-render the tree.

Large documents should use a numeric `expanded` level. `expanded=true` still
materializes the whole tree by design.

## Development

```bash
pnpm install
pnpm dev        # demo at http://localhost:3300
pnpm test
pnpm test:hover # real-browser hover/layout check (uses Chromium)
pnpm typecheck
pnpm lint
pnpm build      # ESM, CJS, IIFE and type declarations in dist/
```

`pnpm test:hover` uses a local Chromium build. Set `CHROME_BIN` if it is not
found automatically.

The demo uses `demo/index.html` and is bundled with esbuild.

## Related

- [`@andypf/json-viewer`](https://github.com/andypf/json-viewer) — the read-only
  viewer with the same themes and visual language.

## License

MIT © Andreas Pfau

# json-editor

![Size](https://img.shields.io/badge/size-85.5KB-green.svg) ![Gzipped](https://img.shields.io/badge/gzipped-24.6KB-brightgreen.svg) [![License](https://img.shields.io/npm/l/%40andypf%2Fjson-editor?color=yellow)](LICENSE.md) [![Coverage](https://img.shields.io/badge/coverage-85.1%25-orange.svg)](#development) [![npm](https://img.shields.io/npm/v/%40andypf%2Fjson-editor)](https://www.npmjs.com/package/@andypf/json-editor) [![CI](https://github.com/andypf/json-editor/actions/workflows/ci.yml/badge.svg)](https://github.com/andypf/json-editor/actions/workflows/ci.yml) ![Tools](https://img.shields.io/badge/tools-Shadow_DOM%2C_Web_Component%2C_React%2C_TypeScript-red) [![Sponsor](https://img.shields.io/badge/sponsor-GitHub_Sponsors-ea4aaa?logo=github)](https://github.com/sponsors/andypf)

A fast, embeddable JSON editor built with Web Components and TypeScript.

`@andypf/json-editor` is the editable further development of
[`@andypf/json-viewer`](https://github.com/andypf/json-viewer)
([npm](https://www.npmjs.com/package/@andypf/json-viewer)). It keeps the
viewer's base16 themes and option vocabulary, and adds a lazy, editable tree
with inline editing. Editing is **optional**: set `readonly` to use the same
component as a read-only viewer.

The two packages are independent. The viewer remains the leaner choice for pure
display, while the editor is the one to use when JSON has to be changed.

> Status: `1.1.3`. The public API follows semantic versioning.

![json-editor with the default-light theme](docs/editor-light.png)

## Demo

Try the live playground at
[pfau-software.de/json-editor/demo](https://pfau-software.de/json-editor/demo/).

## Features

- `<andypf-json-editor>` custom element with Shadow DOM and no runtime
  dependencies.
- Tree-based inline editing of values and object keys.
- Multiline string editing with `Shift+Enter`.
- Add, delete, duplicate and change the type of a node.
- Operation-based undo/redo with a configurable history limit.
- Dirty-state tracking that stays correct across undo, redo and branch changes.
- Live `json-input` drafts for previews and autosave without mutating the model.
- `getDataAsText()` and browser-side JSON downloads.
- JSON Pointer API and `json-change` / `json-input` / `json-dirty` /
  `json-selection` events.
- Search across keys and values, including collapsed branches.
- Lazy rendering for collapsed subtrees and chunked rendering for large arrays.
- Viewer-compatible themes and options, with contrast-aware UI chrome.
- TypeScript types, ESM/CJS/IIFE builds and a React wrapper.

## Relationship to json-viewer

|              | [`json-viewer`](https://github.com/andypf/json-viewer) | `json-editor`                               |
| ------------ | ------------------------------------------------------ | ------------------------------------------- |
| Purpose      | Read-only JSON visualization                           | Editing, plus optional read-only mode       |
| Editing      | No                                                     | Yes                                         |
| Themes       | Base16 themes                                          | The same base16 themes                      |
| Options      | Viewer options                                         | Familiar viewer options plus editor options |
| Size         | Smaller, read-only focused                             | Larger, includes editing and history        |
| Relationship | Read-only library                                      | Editable further development                |

If you only need to display JSON, the viewer is still a good fit. If you need
editing, inline input validation, history or dirty-state handling, use the
editor – and set `readonly` when a particular instance should only be viewed.

## Install

```bash
npm install @andypf/json-editor
# or
pnpm add @andypf/json-editor
# or
yarn add @andypf/json-editor
```

Then import the component once:

```js
import "@andypf/json-editor"
```

Or load the IIFE build directly from a CDN:

```html
<script src="https://unpkg.com/@andypf/json-editor/dist/iife/index.js"></script>

<andypf-json-editor show-toolbar> { "name": "test", "items": [1, 2, 3] } </andypf-json-editor>
```

## Quick start

```html
<andypf-json-editor show-toolbar data='{"name":"Ada","roles":["admin","editor"],"active":true}'></andypf-json-editor>
```

```js
const editor = document.querySelector("andypf-json-editor")

editor.data = {
  name: "Ada",
  roles: ["admin", "editor"],
  active: true,
}

editor.addEventListener("json-change", (event) => {
  console.log("saved JSON:", editor.getData())
})
```

The element supports three ways to provide the initial document:

```html
<!-- 1. JSON string in the data attribute -->
<andypf-json-editor data='{"a":1}'></andypf-json-editor>

<!-- 2. JSON as light DOM content -->
<andypf-json-editor>{ "a": 1 }</andypf-json-editor>

<!-- 3. A property (preferred for objects) -->
<andypf-json-editor></andypf-json-editor>
```

```js
document.querySelector("andypf-json-editor").data = { a: 1 }
```

## Read-only mode: editing is optional

Set `readonly` to disable all editing interactions. The tree can still be
expanded, collapsed, searched, selected and copied, and URL values remain
clickable.

```html
<andypf-json-editor readonly show-toolbar data='{"a":1}'></andypf-json-editor>
```

```js
editor.readonly = true
```

In read-only mode the type menu is disabled, row actions are hidden, and the
toolbar's undo/redo/reset controls are disabled. The public API still remains
available to the host application.

> The editor does not fetch JSON from URLs. If your data comes from a URL, load
> it in your application and assign the parsed value to `data`/`setData()`.

## Options

All options are available as properties (camelCase) and as attributes
(kebab-case). Boolean attributes follow standard HTML semantics: presence
enables the option, `="false"` disables it. Removing an attribute resets it to
its default.

| Option             | Type                                  | Default           | Description                                                                       |
| ------------------ | ------------------------------------- | ----------------- | --------------------------------------------------------------------------------- |
| `data`             | JSON value or JSON string             | `null`            | Initial document. `null` clears the document. Prefer the property for objects.    |
| `indent`           | number                                | `2`               | Indentation step for the tree and copied JSON.                                    |
| `expanded`         | boolean \| number                     | `1`               | Initial expansion depth. `true` expands everything, `false` collapses everything. |
| `theme`            | string \| object                      | `"default-light"` | Built-in theme name or a custom base16 palette object.                            |
| `showDataTypes`    | boolean                               | `true`            | Show type badges such as `string`, `int`, `bool`.                                 |
| `showToolbar`      | boolean                               | `false`           | Show undo/redo, expansion, indentation, details and search controls.              |
| `expandIconType`   | `"arrow"` \| `"square"` \| `"circle"` | `"arrow"`         | Expand/collapse icon style.                                                       |
| `showCopy`         | boolean                               | `true`            | Show the per-row copy button.                                                     |
| `showSize`         | boolean                               | `true`            | Show item counts for objects and arrays.                                          |
| `showLink`         | boolean                               | `true`            | Render HTTP/HTTPS string values as links.                                         |
| `showLineBreaks`   | boolean                               | `false`           | Preserve line breaks inside string values.                                        |
| `showIndentGuides` | boolean                               | `true`            | Show vertical guides for nesting levels.                                          |
| `preserveExpanded` | boolean                               | `false`           | Keep manually expanded rows when `data` is replaced.                              |
| `expandEmpty`      | boolean                               | `true`            | Automatically expand empty objects and arrays.                                    |
| `copyWithKey`      | boolean                               | `false`           | Copy `"key": value` instead of only the value.                                    |
| `readonly`         | boolean                               | `false`           | Disable editing interactions. Editing is optional.                                |
| `enableUndo`       | boolean                               | `true`            | Enable undo/redo interactions. Change tracking for dirty state remains active.    |
| `maxUndoSteps`     | number                                | `200`             | Maximum number of undo steps.                                                     |
| `arrayChunkSize`   | number                                | `100`             | Number of children rendered per chunk.                                            |

### Attributes vs. properties

```js
const editor = document.querySelector("andypf-json-editor")

editor.indent = 2
editor.expanded = 2
editor.theme = "monokai"
editor.showToolbar = true
editor.readonly = false

editor.setAttribute("show-toolbar", "")
editor.setAttribute("expand-icon-type", "square")
```

Use properties for `data`, custom `theme` objects and other non-primitive
values.

## Methods

```js
// Data
editor.getData() // live JSON value
editor.getDataAsText(2) // formatted JSON string; 0 = minified
editor.setData(value) // replace document, reset history
editor.download("data.json") // browser-only JSON download
editor.getValue("/users/0/name") // live value at a JSON Pointer
editor.setValue("/users/0/name", "Ada")
editor.insert("/users/-", { name: "Grace" }) // "-" appends to an array
editor.removeValue("/users/0")
editor.renameKey("/users/0/name", "displayName")

// Dirty state
editor.isDirty // boolean
editor.markClean() // mark the current state as saved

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

### JSON Pointer paths

Paths use JSON Pointer ([RFC 6901](https://datatracker.ietf.org/doc/html/rfc6901)):

- Root: `""`
- Object property: `/user/name`
- Array item: `/users/0`
- Append to an array: `/users/-`

`getValue()` throws for invalid or missing paths. `setValue()` expects an
existing path; use `insert()` to create a new property or array item.

### Data rules

Values must be JSON-serializable. Functions, `undefined`, `NaN`, `Infinity`,
`Date` instances, class instances, sparse arrays, shared references and circular
structures are rejected with a console warning.

- `setData()` and the `data` setter store a **snapshot**. Later mutations of the
  object passed by the caller do not affect the editor.
- Re-assigning structurally identical JSON is a no-op and does not clear the
  undo history.
- `data = null` clears the document. To edit a literal root `null`, pass the
  string `"null"`.
- `getData()`, `getValue()` and the `data` getter return live internal values.
  Treat them as read-only and mutate through the editor API.
- The `data` field in event details is live as well.

## Events

All events bubble and are composed, so they cross the Shadow DOM boundary.

```js
editor.addEventListener("json-change", (event) => {
  const { operation, pointer, value, previous, data } = event.detail
  console.log(operation, pointer, value, previous, data)
})

editor.addEventListener("json-input", (event) => {
  const { pointer, raw, value, valid } = event.detail
  // Live draft while typing; the document is not committed yet.
  console.log(pointer, raw, value, valid)
})

editor.addEventListener("json-dirty", (event) => {
  console.log("dirty:", event.detail.dirty)
})

editor.addEventListener("json-selection", (event) => {
  const { pointer, value } = event.detail
  console.log(pointer, value)
})
```

`json-change` fires for committed changes. Operations are `update`, `insert`,
`delete`, `rename`, `typechange`, `undo`, `redo` and `reset`.

`json-input` fires while typing in a value field. It does not mutate the
document or history. The `valid` flag is `false` for intermediate invalid values
such as an unfinished number.

`json-dirty` fires whenever the dirty state changes: on edits, undo/redo,
`markClean()` and document loads. It also accounts for discarded redo branches.

`json-selection` fires when the selected row changes.

## Editing and keyboard

- Click a string or number value to edit it inline.
- `Enter` or `Tab` commits; `Tab` moves to the next value; `Shift+Tab` moves
  backwards; `Escape` cancels and returns focus to the row.
- `Shift+Enter` inserts a line break in a multiline string.
- `F2` or double-click renames an object key.
- The type badge or the `…` menu switches between string, number, boolean,
  null, object and array.
- The `+` action adds a child to an object or array.
- Booleans need a second click (or `Enter`) to toggle after selecting the row.
- The `…` menu contains duplicate, copy JSON, delete and type actions.
- Invalid input stays visible with an inline error and is not committed.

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

The editor ships the same base16 themes as the viewer (78 palettes) and uses
the same CSS variables. UI chrome and icons use a contrast-aware foreground
(`--je-fg`), while syntax highlighting uses the palette's syntax colors.

```js
import { availableThemes } from "@andypf/json-editor"

editor.theme = "monokai"
console.log(availableThemes)
```

A custom theme is a complete base16 palette:

```js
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

Theme helpers are also available from the subpath:

```js
import { availableThemes, themeForegroundColor, themeStyles } from "@andypf/json-editor/themes"
```

![json-editor with the monokai theme](docs/editor-dark.png)

A visual audit of toolbar icons across representative themes is available in
[`docs/toolbar-themes.png`](docs/toolbar-themes.png).

## React

```jsx
import JsonEditor from "@andypf/json-editor/react"
import { useRef } from "react"

export function Example({ data }) {
  const editorRef = useRef(null)

  return (
    <>
      <JsonEditor
        ref={editorRef}
        data={data}
        showToolbar
        expanded={2}
        onChange={(detail) => console.log("change", detail.pointer)}
        onInput={(detail) => console.log("draft", detail.raw, detail.valid)}
        onDirty={(detail) => console.log("dirty", detail.dirty)}
        onSelection={(detail) => console.log("selected", detail.pointer)}
      />
      <button type="button" onClick={() => editorRef.current?.markClean()}>
        Save
      </button>
    </>
  )
}
```

The wrapper assigns options as element properties, so it works with React 18
and 19. Use a ref for imperative methods such as `getData()`, `markClean()`,
`undo()` or `download()`.

## Large documents and performance

- Collapsed subtrees are not materialized until they are expanded.
- Children are rendered in chunks controlled by `arrayChunkSize`.
- Row interactions use event delegation instead of per-row listeners.
- Undo/redo stores inverse operations, not document snapshots.
- Indentation is a CSS variable; changing it does not rebuild the tree.
- Search traverses the model, so it also finds values in collapsed branches.

Large documents should use a numeric `expanded` level. `expanded=true` expands
every container and can be expensive; chunking still applies per container.

The editor is not a virtualized viewer. Rows that have been loaded stay in the
DOM, and the full document, its initial snapshot and the undo history are kept
in memory. `setData` validates and clones the value, and large JSON strings are
parsed on the main thread.

Search is synchronous and runs on every keystroke. It scans the whole model and
expands every match, so a broad term — or a match deep inside a large array —
can block the UI and materialize thousands of rows. For large documents, prefer
specific search terms, keep `expanded` numeric, and tune `arrayChunkSize`.
`enableUndo=false` disables the undo/redo interactions but still records
history; lower `maxUndoSteps` if history memory matters.

For hundreds of thousands of nodes, very wide arrays or multi-megabyte strings,
consider paging the data, a virtualized viewer, or `@andypf/json-viewer` for
read-only use.

## Browser support and SSR

- Requires Custom Elements v1 and Shadow DOM.
- Constructable stylesheets are used when available, with a `<style>` fallback.
- The ESM/CJS module can be imported in Node/SSR without touching `document`;
  the custom element is only registered when `customElements` exists.
- React is an optional peer dependency used only by the React wrapper.

## Bundle size

The ESM build (`dist/esm/index.js`) is approximately **85.5 KB minified / 24.6 KB
gzip** and includes all 78 themes. The standalone themes entry is about
**16 KB minified / 6.6 KB gzip**; the editor core excluding the palette data is
roughly **18 KB gzip**.

For comparison, `@andypf/json-viewer` documents a size of about **47.7 KB
minified / 15.3 KB gzip**. The editor is larger because it adds editing,
history, dirty state, events and the editor UI.

Measured sizes may change slightly between releases. Run `pnpm build` and
inspect `dist/` for the exact current values.

## Development

```bash
pnpm install
pnpm dev          # demo at http://localhost:3300
pnpm test
pnpm test:coverage # unit tests with coverage thresholds
pnpm test:hover    # real-browser hover/layout check (Chromium)
pnpm test:input    # long-string editor width/scroll check (Chromium)
pnpm theme:audit   # contrast audit for all bundled themes
pnpm typecheck
pnpm lint
pnpm format:check
pnpm build         # ESM, CJS, IIFE and type declarations in dist/
pnpm build:demo    # rebuild demo/build/index.js for GitHub Pages
```

`pnpm test:hover` and `pnpm test:input` use a local Chromium build. Set
`CHROME_BIN` if it is not found automatically. The demo is in
`demo/index.html` and is bundled with esbuild. Its built bundle,
`demo/build/index.js`, is committed because GitHub Pages serves it directly
from the repository; run `pnpm build:demo` and commit the result after demo
changes.

The design notes and architecture are in [`docs/concept.md`](docs/concept.md).

## License

MIT © Andreas Pfau

Related: [`@andypf/json-viewer`](https://github.com/andypf/json-viewer) ·
[npm](https://www.npmjs.com/package/@andypf/json-viewer)

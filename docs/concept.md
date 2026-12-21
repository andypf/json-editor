# Concept: `@andypf/json-editor`

Status: design document, initial implementation in `1.0.0`

## 1. Summary

A JSON editor is a natural extension of `@andypf/json-viewer`: same audience
(developer tools, admin UIs, configuration editors, API mocking, low-code),
same technical approach (Web Component, no framework lock-in, small and fast),
and a higher value per integration.

The important distinction is that **editing is a different product category
from viewing**. The hard parts are not rendering but state management,
undo/redo, keyboard interaction, validation, focus and caret preservation, and
data integrity. A viewer is measured in weeks; a good editor is measured in
months.

Decision:

- Build a **separate package**, `@andypf/json-editor`.
- Do **not** depend on `@andypf/json-viewer` for the view layer.
- Reuse its visual language, themes, option vocabulary, utilities and build
  approach.
- Write the editor renderer and state model from scratch.

## 2. Why a separate package

Adding editing to the existing viewer package would put a stable, widely used
library at risk. The editor has a different target audience, a larger surface
area, and different performance constraints. It also needs its own release
cadence while the interaction model is still evolving.

A shared package can make sense later, but only after both products are stable:

```
@andypf/json-themes   shared palettes and CSS variables
@andypf/json-core     optional shared pointer/model utilities
@andypf/json-viewer   read-only renderer
@andypf/json-editor   editable renderer
```

Extracting a shared core now would slow down both projects and risk regressions
in the viewer before the editor has proven its product-market fit.

## 3. What can be reused from `json-viewer`

`json-viewer` is a render-only component:

- `component.js` keeps options and a parsed value, compares updates with
  `JSON.stringify`, and delegates rendering.
- `renderer/container.js` builds a root `DataRow`.
- `renderer/data-row.js` builds one DOM row per JSON node **eagerly**, with
  closures for expand, copy, search and tooltip. Collapsed subtrees exist in the
  DOM and are hidden with CSS.
- Paths exist only internally as dotted strings for expansion state and
  tooltips. There is no public path API, node identity, per-value setter or
  change event.
- Themes are a clean, reusable asset: base16 palettes compiled to CSS
  variables.

An editor needs what the viewer deliberately does not have:

1. Incremental updates that preserve focus and caret.
2. Stable node identity for selection, undo, validation errors and drag/drop.
3. Bidirectional flow: input → model → event → targeted re-render.
4. Per-row states: editing, invalid, selected, drag-over, read-only.
5. Keyboard and focus management, including IME composition.
6. Lazy materialization and chunking for large documents.
7. Event delegation instead of one listener/closure per row.

Embedding the viewer and overlaying editors would mean fragile DOM surgery on
private classes and closures. Rejected.

Reusable parts:

| Part                                    | Reusable     | Decision                                   |
| --------------------------------------- | ------------ | ------------------------------------------ |
| `themes.js` palettes and `themeStyles`  | Yes          | Copy and type; later extract `json-themes` |
| CSS design tokens and row styling       | Mostly       | Adapt, keep the visual language            |
| `dataType`, `isUrl` helpers             | Yes          | Rewritten in `value.ts`                    |
| Attribute validation patterns           | Yes          | Rewritten in TypeScript                    |
| Search and tooltip ideas                | Conceptually | Model-based search implemented separately  |
| `data-row.js`, `container.js`           | No           | New lazy renderer                          |
| Build setup (ESM/CJS/IIFE, React entry) | Yes          | esbuild + `tsc` declarations               |
| Demo, README, theme gallery structure   | Yes          | Adapted                                    |

## 4. Architecture

### 4.1 Principles

- One custom element, `<andypf-json-editor>`, Shadow DOM, TypeScript, no
  runtime dependencies.
- The canonical model is a plain JSON value, not a parallel normalized tree.
- View state is separate: expanded paths, selection, active edit, search and
  undo history.
- Nodes are addressed with JSON Pointer (RFC 6901). This aligns with JSON
  Patch, JSON Schema error paths, and the public API.
- Event delegation at the container level. Rows carry `data-pointer` and
  `data-role` attributes.
- Lazy rendering: a container's children are created only when it is expanded.
- No `contenteditable`. Use `<input>` for keys and numbers and an auto-growing
  `<textarea>` for strings, so line breaks survive editing.
- Numbers stay text while editing; parse and validate on commit.

### 4.2 Modules

```
src/
  component.ts          custom element, options, public API, events
  model.ts              JsonDocument: pointer-addressed mutations
  history.ts            operation-based undo/redo stacks
  json-pointer.ts       pointer parsing, escaping, resolution
  value.ts              JSON type guards, validation, cloning
  themes.ts             base16 palettes
  styles.css            viewer-compatible design + editor UI
  renderer/
    renderer.ts         lazy DOM, selection, keyboard, editing, search
    row.ts              pure row DOM builder
    toolbar.ts          toolbar and search controls
```

### 4.3 Model and updates

- Mutations go through `JsonDocument`: `set`, `insert`, `delete`, `rename`.
- Every mutation returns an operation that can be reverted.
- Undo/redo stores inverse operations, not snapshots.
- After an edit, only the affected row is updated. Structural changes rebuild
  the affected container.
- Array index shifts are handled by LIFO undo ordering.

A normalized node tree may become useful when virtualization or drag/drop
lands. It is intentionally avoided in the MVP to keep the public model simple
and prevent two sources of truth.

### 4.4 Rendering and performance

- Collapsed children are never created.
- `arrayChunkSize` limits the initial number of children; a "load more" row
  renders the next chunk.
- Search traverses the model, not the DOM, so it also finds nodes in collapsed
  branches. Matches are revealed by expanding their ancestor path.
- Indentation is controlled by the `--indent-step` CSS variable; the expand
  gutter (`--tree-step`) is derived from it and keeps keys, the icon and the
  indent guide aligned. Changing the indent option does not rebuild the tree.
- Copying a subtree serializes only that subtree.
- The renderer keeps a `Map<pointer, RowView>` for materialized rows only.

### 4.5 Undo/redo

- Operation kinds: `set`, `insert`, `delete`, `rename`.
- `History` moves operations between undo and redo stacks; the document applies
  or reverts them.
- The history is cleared by `setData` and by reset.
- Typing is committed on `Enter`, `Tab` or blur, so one committed field edit is
  one operation. No per-keystroke history entries.

### 4.6 Public API

Attributes mirror the viewer where it makes sense. Complex values are
properties.

Properties: `data`, `indent`, `expanded`, `theme`, `showDataTypes`,
`showToolbar`, `expandIconType`, `showCopy`, `showSize`, `showLink`,
`showLineBreaks`, `showIndentGuides`, `preserveExpanded`, `expandEmpty`,
`copyWithKey`, `readonly`, `enableUndo`, `maxUndoSteps`, `arrayChunkSize`.

Methods:

```js
getData()
getDataAsText(indent)
download(filename, indent)
isDirty
markClean()
setData(value)
getValue(pointer)
setValue(pointer, value)
insert(pointer, value)
removeValue(pointer)
renameKey(pointer, nextKey)
undo()
redo()
expandAll()
collapseAll()
expandTo(pointer)
select(pointer)
beginEdit(pointer)
search(term)
clearSearch()
```

Events:

- `json-change` with `{ operation, pointer, value?, previous?, data }`
- `json-input` with `{ pointer, raw, value?, valid }`
- `json-dirty` with `{ dirty }`
- `json-selection` with `{ pointer, value }`

All events bubble and are composed.

## 5. Interaction design

The guiding principle: **the tree behaves like a code editor, not like a form.**

- Click a value to edit it inline. `Enter` commits, `Escape` cancels, `Tab`
  commits and moves on.
- Object keys are edited inline via `F2` or double-click.
- Add child with `+` on a container row. Arrays append; objects get a generated
  unique key and immediately start key editing.
- Delete from the row menu or with `Delete`. Prefer undo over confirmation
  dialogs.
- Change type from the type badge or row menu: string, number, boolean, null,
  object, array.
- Arrow keys navigate the visible tree. `ArrowRight` expands or enters,
  `ArrowLeft` collapses or moves to the parent.
- Roving tabindex: exactly one row is tabbable.
- Invalid input stays visible with an inline error and is not committed.
- Read-only mode removes all editing actions but keeps expansion, selection,
  search and copy.

## 6. Visual and theme parity

The editor should feel like the viewer:

- Same base16 CSS variables and theme names.
- Same row vocabulary: key, colon, braces, ellipsis, item count, type badges,
  copy and link icons.
- Same expand icon variants.
- Same toolbar visual language, extended with undo/redo.
- Same option names and kebab-case attributes.

Indent guides are a single continuous border on a dedicated `.children`
container per level, aligned with the center of the expand icon. They can be
disabled with `showIndentGuides` (`show-indent-guides`). Closing brackets are
muted so they do not compete with the structural guides.

The editor intentionally adds selection highlighting, editable inputs, row
actions and a context menu. Those use the existing theme variables, so every
viewer theme works unchanged.

### Theme strategy

The palettes are copied into the editor for now. This avoids a hard dependency
on the viewer and keeps the editor installable on its own. Once both packages
are stable, the palettes can move into `@andypf/json-themes` without changing
the public API.

### Icon contrast and toolbar

The viewer uses the accent color (`base0D`) for icons on a `base01` button
surface. An audit of the bundled palettes shows that this combination is below
the 3:1 WCAG threshold for non-text UI in 24 of 78 themes (`base0E` adds more
failures; 33 themes fail when both accents are considered). In `default-light`
the contrast is only 1.95:1, and `macintosh` drops to 1.04:1.

The editor therefore:

- Uses **ghost toolbar buttons**: no permanent filled tile, a 28px hit area and
  a subtle hover surface. This keeps the toolbar compact and lets the tree
  remain the visual focus.
- Uses `themeForegroundColor()` to pick the highest-contrast of `base07`,
  `base06` and `base05` against `base00`, exposed as `--je-fg`.
- Uses `--je-fg` for icons, keys, punctuation, menus and other UI chrome. Syntax
  highlighting still uses the theme's syntax colors.
- Uses a light 1px toolbar separator and grouped controls instead of a row of
  independent button tiles.

Result: the chosen UI foreground is at least 4.5:1 against the background in
all 78 bundled themes. The audit is reproducible with `pnpm theme:audit`; a
visual gallery is in [`toolbar-themes.png`](toolbar-themes.png).

Some upstream base16 palettes still have low-contrast syntax colors (for
example `material-lighter`). The editor does not rewrite those palettes; it
only guarantees readable UI chrome and icons.

## 7. Build and quality

- TypeScript with `strict`, emitted `.d.ts` files.
- esbuild for ESM, CJS, IIFE and the demo.
- Vitest + jsdom for model, pointer, history and component interaction tests.
- ESLint (flat config) and Prettier.
- No runtime dependencies. React is an optional peer for the wrapper.
- CI runs typecheck, lint, formatting, unit tests, theme audit and production
  build. Browser layout checks for hover and long-string editing use
  `playwright-core` with a local Chromium.

Focus, caret, IME and clipboard behaviour still deserve deeper browser-level
tests.

## 8. Roadmap

### 1.0.0 — foundation

- Lazy renderer, inline value/key editing, add/delete/duplicate/type change.
- Multiline string editing with `Shift+Enter`.
- Undo/redo, JSON Pointer API, change/selection events.
- Viewer-compatible options and themes, toolbar, model-based search.
- TypeScript types, ESM/CJS/IIFE builds, React wrapper, demo, tests.

### 1.1.0 — integration and productivity

- Dirty state, `json-input` drafts and `getDataAsText`/`download`.
- Copy/paste of subtrees and duplicate shortcuts.
- Search & replace.
- Optional custom validator hook.
- Browser layout tests and theme audit.

### 1.2.0 — integration

- JSON Schema validation (optional module, `ajv` peer).
- JSON Patch / Merge Patch import and export.
- Text/raw mode with lint and apply.
- Framework wrappers beyond React.

### Later

- Diff view.
- Optional form generation from schema.
- Shared `json-themes` / `json-core` packages.

## 9. Open decisions

1. **Raw/text mode:** phase 2 or core? Current plan: phase 2, tree-first.
2. **Schema:** validation only, or form generation too? Current plan:
   validation only; forms are a separate product.
3. **Themes:** copy now, extract later. Current implementation: copied.
4. **Monorepo:** separate repo for now; consolidate only if the shared surface
   grows.
5. **Controlled data:** internal state with `data` as initial value/reset;
   integration via events. No React-style controlled loop.
6. **Virtualization:** chunking now; true windowing only if measurements show a
   need.

## 10. Anti-patterns

- `contenteditable` for values or keys.
- Rebuilding the whole tree on every keystroke.
- `JSON.stringify` as change detection in the hot path.
- Snapshot undo for large documents.
- Modal dialogs for ordinary value editing.
- Confirmation dialogs where undo is enough.
- Mixing model and view state.
- Shipping a schema-driven form generator inside the core.
- Making the editor a dependency of the viewer, or vice versa.
- Drag/drop before selection, paths and undo are rock solid.

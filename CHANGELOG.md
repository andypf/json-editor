# Changelog

All notable changes to this project will be documented in this file.

## 1.1.3

Documentation patch.

### Changed

- Replaced the playground screenshots with editor component screenshots.
- Refreshed the demo version label and theme gallery for 1.1.3.

## 1.1.2

Documentation patch.

### Changed

- Added npm, license, bundle size, coverage, CI, tooling and sponsor badges.
- Updated the bundle-size comparison with `@andypf/json-viewer`.
- Refreshed the demo and screenshots for 1.1.2.

## 1.1.1

First published release. Includes the 1.1.0 feature set plus the packaging,
alignment and documentation fixes below.

### Fixed

- Added separate CJS declaration files (`.d.cts`) and conditional `types`
  exports so TypeScript resolves both `import` and `require` correctly under
  `NodeNext`/`Node16`.
- Centered the expand icon in a dedicated tree gutter, aligned leaf and
  container keys, and aligned closing brackets with the key column.

### Changed

- Require Node.js 18 or newer.
- Refreshed the demo playground, README screenshots and npm links.

## 1.1.0

### Added

- Dirty state via `isDirty`, `markClean()` and the `json-dirty` event.
- Live `json-input` drafts while editing, without mutating the document or history.
- `getDataAsText(indent)` and browser-only `download(filename, indent)`.
- `showIndentGuides` (`show-indent-guides`) option.
- Contrast-aware UI foreground (`themeForegroundColor`, `--je-fg`) that keeps
  icons and UI chrome readable across all bundled themes.
- React props `onInput` and `onDirty`.

### Changed

- Compact ghost toolbar with grouped controls, SVG history icons and a
  long-string-friendly inline editor.
- Row actions use consistent SVG icons; copy is a real focusable button.
- Indent guides use one continuous line per level, aligned with the expand icon.
- Read-only mode now also disables type changes and toolbar undo/redo/reset.
- `enableUndo` only controls undo/redo interactions; change tracking remains
  available for dirty state.

### Fixed

- Prevented prototype pollution through `__proto__` keys.
- Rejected shared references, circular structures and sparse arrays.
- Cloned `setData`/`setValue`/`insert` inputs so caller objects cannot mutate the
  editor state.
- Guarded against non-cloneable values such as proxies.
- Fixed search navigation, toolbar search synchronization and stale search
  highlights after edits.
- Fixed deep shift-click collapse, IME commits, invalid Tab commits and focus
  loss after cancelling an edit.
- Fixed long-string input overflow/inner scrollbars and a 2px row-action overlap.
- Added theme contrast audit and browser layout checks.

## 1.0.0

Initial stable release.

- `<andypf-json-editor>` Web Component with a lazy, tree-based renderer.
- Inline editing for values and object keys.
- Add, delete, duplicate and change type via row actions and a context menu.
- Operation-based undo/redo with configurable history size.
- JSON Pointer API and `json-change` / `json-selection` events.
- Search across keys and values, including collapsed branches.
- Viewer-compatible themes, options and visual language.
- TypeScript types, ESM/CJS/IIFE builds and a React wrapper.

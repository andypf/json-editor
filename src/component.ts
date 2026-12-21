import styles from "./styles.css?inline"
import { History } from "./history.js"
import { childPointer, lastSegment, parentPointer } from "./json-pointer.js"
import { JsonDocument, uniqueKey, type Operation } from "./model.js"
import { Renderer, type RendererCallbacks } from "./renderer/renderer.js"
import { themeForegroundColor, themeStyles } from "./themes.js"
import type {
  ChangeOperation,
  ExpandIconType,
  JsonChangeDetail,
  JsonDirtyDetail,
  JsonEditorOptions,
  JsonInputDetail,
  JsonSelectionDetail,
  JsonType,
  JsonValue,
  ThemeDefinition,
} from "./types.js"
import { assertJsonValue, cloneJsonValue, isContainer, isJsonObject, jsonTypeOf, parseJsonNumber } from "./value.js"
import {
  validateBoolean,
  validateBooleanOrPositiveNumber,
  validatePositiveNumber,
  validateString,
} from "./validator.js"

const DEFAULT_OPTIONS: JsonEditorOptions = {
  indent: 2,
  expanded: 1,
  theme: "default-light",
  showDataTypes: true,
  showToolbar: false,
  expandIconType: "arrow",
  showCopy: true,
  showSize: true,
  showLink: true,
  showLineBreaks: false,
  showIndentGuides: true,
  preserveExpanded: false,
  expandEmpty: true,
  copyWithKey: false,
  readonly: false,
  enableUndo: true,
  maxUndoSteps: 200,
  arrayChunkSize: 100,
}

type BooleanOptionName =
  | "showDataTypes"
  | "showToolbar"
  | "showCopy"
  | "showSize"
  | "showLink"
  | "showLineBreaks"
  | "showIndentGuides"
  | "preserveExpanded"
  | "expandEmpty"
  | "copyWithKey"
  | "readonly"
  | "enableUndo"

const BASE_STYLES = typeof styles === "string" ? styles : ""

const supportsConstructableStylesheets =
  typeof CSSStyleSheet !== "undefined" &&
  typeof CSSStyleSheet.prototype.replaceSync === "function" &&
  typeof ShadowRoot !== "undefined" &&
  "adoptedStyleSheets" in ShadowRoot.prototype

const baseStyleSheet = supportsConstructableStylesheets ? new CSSStyleSheet() : null
if (baseStyleSheet) baseStyleSheet.replaceSync(BASE_STYLES)

// Keep the module importable in SSR environments where HTMLElement is absent.
const HTMLElementBase: typeof HTMLElement =
  typeof HTMLElement === "undefined" ? (class {} as unknown as typeof HTMLElement) : HTMLElement

const OBSERVED_ATTRIBUTES = [
  "indent",
  "expanded",
  "theme",
  "show-data-types",
  "show-toolbar",
  "expand-icon-type",
  "show-copy",
  "show-size",
  "show-link",
  "show-line-breaks",
  "show-indent-guides",
  "preserve-expanded",
  "expand-empty",
  "copy-with-key",
  "readonly",
  "enable-undo",
  "max-undo-steps",
  "array-chunk-size",
  "data",
] as const

/**
 * `<andypf-json-editor>` — a tree-based JSON editor built as a Web Component.
 *
 * The element is framework agnostic. Attributes and properties are both
 * supported; complex values (`data`, `theme`) should be set as properties.
 */
export class JsonEditor extends HTMLElementBase {
  static get observedAttributes(): readonly string[] {
    return OBSERVED_ATTRIBUTES
  }

  #options: JsonEditorOptions = { ...DEFAULT_OPTIONS }
  #document = new JsonDocument(null)
  #history = new History(DEFAULT_OPTIONS.maxUndoSteps)
  #renderer: Renderer
  #initialData: JsonValue | undefined = undefined
  #cleanState = 0
  #dirty = false
  #themeSheet: CSSStyleSheet | null = null
  #themeStyleElement: HTMLStyleElement | null = null
  #themeApplied = false
  #hasData = false

  constructor() {
    super()

    const shadowRoot = this.attachShadow({ mode: "open" })

    if (supportsConstructableStylesheets && baseStyleSheet) {
      this.#themeSheet = new CSSStyleSheet()
      shadowRoot.adoptedStyleSheets = [baseStyleSheet, this.#themeSheet]
    } else {
      const baseStyles = document.createElement("style")
      baseStyles.textContent = BASE_STYLES
      shadowRoot.appendChild(baseStyles)
      this.#themeStyleElement = document.createElement("style")
      shadowRoot.appendChild(this.#themeStyleElement)
    }

    this.#applyTheme(DEFAULT_OPTIONS.theme)

    const callbacks: RendererCallbacks = {
      onSelect: (pointer) => this.#emitSelection(pointer),
      onToggle: () => undefined,
      onCommitValue: (pointer, value) => this.#commitValue(pointer, value),
      onCommitKey: (pointer, nextKey) => this.#commitKey(pointer, nextKey),
      onInput: (pointer, raw, value, valid) => this.#emitInput(pointer, raw, value, valid),
      onAddChild: (pointer) => this.#addChild(pointer),
      onDelete: (pointer) => this.#deletePointer(pointer),
      onDuplicate: (pointer) => this.#duplicate(pointer),
      onChangeType: (pointer, type) => this.#changeType(pointer, type),
      onUndo: () => this.undo(),
      onRedo: () => this.redo(),
      onReset: () => this.#reset(),
      onIndentChange: (indent) => {
        this.indent = indent
      },
      onExpandedChange: (expanded) => {
        this.expanded = expanded
      },
      onShowDetailsChange: (show) => {
        this.showDataTypes = show
        this.showSize = show
      },
    }

    this.#renderer = new Renderer(shadowRoot, this.#options, callbacks)
    this.#renderer.setHistoryState(false, false)
    this.#renderer.setData(undefined, false)
  }

  // ---------------------------------------------------------------------------
  // Attributes
  // ---------------------------------------------------------------------------

  attributeChangedCallback(name: string, _oldValue: string | null, newValue: string | null): void {
    if (name === "data") {
      this.data = newValue
      return
    }

    if (newValue === null) {
      this.#applyDefault(name)
      return
    }

    const value = newValue === "" || newValue === name ? "true" : newValue

    switch (name) {
      case "indent":
        this.indent = value
        return
      case "expanded":
        this.expanded = value
        return
      case "theme":
        this.theme = value
        return
      case "show-data-types":
        this.showDataTypes = value
        return
      case "show-toolbar":
        this.showToolbar = value
        return
      case "expand-icon-type":
        this.expandIconType = value
        return
      case "show-copy":
        this.showCopy = value
        return
      case "show-size":
        this.showSize = value
        return
      case "show-link":
        this.showLink = value
        return
      case "show-line-breaks":
        this.showLineBreaks = value
        return
      case "show-indent-guides":
        this.showIndentGuides = value
        return
      case "preserve-expanded":
        this.preserveExpanded = value
        return
      case "expand-empty":
        this.expandEmpty = value
        return
      case "copy-with-key":
        this.copyWithKey = value
        return
      case "readonly":
        this.readonly = value
        return
      case "enable-undo":
        this.enableUndo = value
        return
      case "max-undo-steps":
        this.maxUndoSteps = value
        return
      case "array-chunk-size":
        this.arrayChunkSize = value
        return
      default:
        return
    }
  }

  // ---------------------------------------------------------------------------
  // Properties
  // ---------------------------------------------------------------------------

  get options(): JsonEditorOptions {
    return { ...this.#options }
  }

  get data(): JsonValue {
    return this.#document.root
  }

  set data(value: unknown) {
    this.#load(value, true)
  }

  set indent(value: unknown) {
    try {
      const indent = validatePositiveNumber(value)
      if (this.#options.indent === indent) return
      this.#options.indent = indent
      this.#renderer.setOptions(this.#options)
    } catch (error) {
      this.#warn(`indent: ${(error as Error).message}`)
    }
  }

  get indent(): number {
    return this.#options.indent
  }

  set expanded(value: unknown) {
    try {
      const expanded = validateBooleanOrPositiveNumber(value)
      if (this.#options.expanded === expanded) return
      this.#options.expanded = expanded
      this.#renderer.setOptions(this.#options)
      this.#renderer.resetExpansion()
      this.#renderer.render()
    } catch (error) {
      this.#warn(`expanded: ${(error as Error).message}`)
    }
  }

  get expanded(): boolean | number {
    return this.#options.expanded
  }

  set theme(value: string | ThemeDefinition) {
    this.#applyTheme(value)
  }

  get theme(): string | ThemeDefinition {
    return this.#options.theme
  }

  set expandIconType(value: unknown) {
    try {
      const iconType = validateString(value) as ExpandIconType
      if (!["arrow", "square", "circle"].includes(iconType)) {
        throw new Error("should be one of arrow, square, circle")
      }
      if (this.#options.expandIconType === iconType) return
      this.#options.expandIconType = iconType
      this.#renderer.setOptions(this.#options)
    } catch (error) {
      this.#warn(`expandIconType: ${(error as Error).message}`)
    }
  }

  get expandIconType(): ExpandIconType {
    return this.#options.expandIconType
  }

  set maxUndoSteps(value: unknown) {
    try {
      const steps = validatePositiveNumber(value)
      if (this.#options.maxUndoSteps === steps) return
      this.#options.maxUndoSteps = Math.max(1, Math.floor(steps))
      this.#history.setLimit(this.#options.maxUndoSteps)
      this.#syncHistoryState()
    } catch (error) {
      this.#warn(`maxUndoSteps: ${(error as Error).message}`)
    }
  }

  get maxUndoSteps(): number {
    return this.#options.maxUndoSteps
  }

  set arrayChunkSize(value: unknown) {
    try {
      const size = validatePositiveNumber(value)
      if (this.#options.arrayChunkSize === size) return
      this.#options.arrayChunkSize = Math.max(1, Math.floor(size))
      this.#renderer.setOptions(this.#options)
    } catch (error) {
      this.#warn(`arrayChunkSize: ${(error as Error).message}`)
    }
  }

  get arrayChunkSize(): number {
    return this.#options.arrayChunkSize
  }

  set showDataTypes(value: unknown) {
    this.#setBooleanOption("showDataTypes", value)
  }

  get showDataTypes(): boolean {
    return this.#options.showDataTypes
  }

  set showToolbar(value: unknown) {
    this.#setBooleanOption("showToolbar", value)
  }

  get showToolbar(): boolean {
    return this.#options.showToolbar
  }

  set showCopy(value: unknown) {
    this.#setBooleanOption("showCopy", value)
  }

  get showCopy(): boolean {
    return this.#options.showCopy
  }

  set showSize(value: unknown) {
    this.#setBooleanOption("showSize", value)
  }

  get showSize(): boolean {
    return this.#options.showSize
  }

  set showLink(value: unknown) {
    this.#setBooleanOption("showLink", value)
  }

  get showLink(): boolean {
    return this.#options.showLink
  }

  set showLineBreaks(value: unknown) {
    this.#setBooleanOption("showLineBreaks", value)
  }

  get showLineBreaks(): boolean {
    return this.#options.showLineBreaks
  }

  set showIndentGuides(value: unknown) {
    this.#setBooleanOption("showIndentGuides", value)
  }

  get showIndentGuides(): boolean {
    return this.#options.showIndentGuides
  }

  set preserveExpanded(value: unknown) {
    this.#setBooleanOption("preserveExpanded", value)
  }

  get preserveExpanded(): boolean {
    return this.#options.preserveExpanded
  }

  set expandEmpty(value: unknown) {
    this.#setBooleanOption("expandEmpty", value, true)
  }

  get expandEmpty(): boolean {
    return this.#options.expandEmpty
  }

  set copyWithKey(value: unknown) {
    this.#setBooleanOption("copyWithKey", value)
  }

  get copyWithKey(): boolean {
    return this.#options.copyWithKey
  }

  set readonly(value: unknown) {
    this.#setBooleanOption("readonly", value)
  }

  get readonly(): boolean {
    return this.#options.readonly
  }

  set enableUndo(value: unknown) {
    this.#setBooleanOption("enableUndo", value)
  }

  get enableUndo(): boolean {
    return this.#options.enableUndo
  }

  // ---------------------------------------------------------------------------
  // Public methods
  // ---------------------------------------------------------------------------

  getData(): JsonValue {
    return this.#document.root
  }

  getDataAsText(indent: number = this.#options.indent): string {
    const spaces = Number.isFinite(indent) ? Math.max(0, Math.floor(indent)) : this.#options.indent
    return JSON.stringify(this.#document.root, null, spaces) ?? "null"
  }

  download(filename = "data.json", indent: number = this.#options.indent): void {
    if (
      typeof document === "undefined" ||
      typeof Blob === "undefined" ||
      typeof URL === "undefined" ||
      typeof URL.createObjectURL !== "function"
    ) {
      this.#warn("download: file downloads are not supported in this environment")
      return
    }

    const blob = new Blob([this.getDataAsText(indent)], { type: "application/json" })
    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.href = url
    link.download = filename
    link.style.display = "none"
    document.body.appendChild(link)
    link.click()
    link.remove()
    setTimeout(() => URL.revokeObjectURL?.(url), 0)
  }

  get isDirty(): boolean {
    return this.#dirty
  }

  markClean(): void {
    this.#cleanState = this.#history.currentState
    this.#syncDirty()
  }

  setData(value: unknown): void {
    this.#load(value, true)
  }

  getValue(pointer: string): JsonValue {
    return this.#document.get(pointer)
  }

  setValue(pointer: string, value: JsonValue): void {
    if (!this.#isJson(value)) return
    try {
      this.#commitValue(pointer, cloneJsonValue(value))
    } catch (error) {
      this.#warn(`value: ${(error as Error).message}`)
    }
  }

  insert(pointer: string, value: JsonValue): void {
    if (!this.#isJson(value)) return
    try {
      const inserted = cloneJsonValue(value)
      const parent = parentPointer(pointer)
      const operation = this.#document.insert(pointer, inserted)
      this.#record(operation)
      this.#renderer.setRoot(this.#document.root)
      this.#renderer.refreshRow(parent)
      this.#renderer.expandTo(operation.pointer)
      this.#renderer.setSelection(operation.pointer, { emit: false })
      this.#emitChange("insert", operation.pointer, inserted)
    } catch (error) {
      this.#warn(`insert: ${(error as Error).message}`)
    }
  }

  removeValue(pointer: string): void {
    this.#deletePointer(pointer)
  }

  renameKey(pointer: string, nextKey: string): void {
    this.#commitKey(pointer, nextKey)
  }

  undo(): void {
    if (!this.#options.enableUndo) return
    const operation = this.#history.undo()
    if (!operation) return
    try {
      this.#document.revert(operation)
      this.#renderer.setRoot(this.#document.root)
      this.#renderer.render()
      this.#syncHistoryState()
      this.#syncDirty()
      this.#emitOperationChange(operation, "undo")
    } catch (error) {
      this.#warn(`undo: ${(error as Error).message}`)
    }
  }

  redo(): void {
    if (!this.#options.enableUndo) return
    const operation = this.#history.redo()
    if (!operation) return
    try {
      this.#document.apply(operation)
      this.#renderer.setRoot(this.#document.root)
      this.#renderer.render()
      this.#syncHistoryState()
      this.#syncDirty()
      this.#emitOperationChange(operation, "redo")
    } catch (error) {
      this.#warn(`redo: ${(error as Error).message}`)
    }
  }

  expandAll(): void {
    this.expanded = true
  }

  collapseAll(): void {
    this.expanded = 0
  }

  expandTo(pointer: string): void {
    try {
      this.#renderer.expandTo(pointer)
    } catch (error) {
      this.#warn(`expandTo: ${(error as Error).message}`)
    }
  }

  select(pointer: string): void {
    try {
      this.#renderer.expandTo(pointer)
      this.#renderer.setSelection(pointer, { focus: true, emit: true })
    } catch (error) {
      this.#warn(`select: ${(error as Error).message}`)
    }
  }

  beginEdit(pointer: string): void {
    try {
      this.#renderer.expandTo(pointer)
      this.#renderer.beginEditValue(pointer)
    } catch (error) {
      this.#warn(`beginEdit: ${(error as Error).message}`)
    }
  }

  search(term: string): void {
    this.#renderer.search(term)
  }

  clearSearch(): void {
    this.#renderer.search("")
  }

  // ---------------------------------------------------------------------------
  // Lifecycle
  // ---------------------------------------------------------------------------

  connectedCallback(): void {
    if (this.#hasData) return
    const content = this.textContent?.trim() ?? ""
    if (content) {
      this.textContent = ""
      this.data = content
    }
  }

  disconnectedCallback(): void {
    this.#renderer.destroy()
  }

  // ---------------------------------------------------------------------------
  // Internal state helpers
  // ---------------------------------------------------------------------------

  #setBooleanOption(name: BooleanOptionName, value: unknown, reRender = false): void {
    try {
      const parsed = validateBoolean(value)
      if (this.#options[name] === parsed) return
      this.#options[name] = parsed
      this.#renderer.setOptions(this.#options)
      if (reRender) this.#renderer.render()
      this.#syncHistoryState()
    } catch (error) {
      this.#warn(`${name}: ${(error as Error).message}`)
    }
  }

  #applyDefault(attribute: string): void {
    switch (attribute) {
      case "indent":
        this.indent = DEFAULT_OPTIONS.indent
        return
      case "expanded":
        this.expanded = DEFAULT_OPTIONS.expanded
        return
      case "theme":
        this.theme = DEFAULT_OPTIONS.theme
        return
      case "show-data-types":
        this.showDataTypes = DEFAULT_OPTIONS.showDataTypes
        return
      case "show-toolbar":
        this.showToolbar = DEFAULT_OPTIONS.showToolbar
        return
      case "expand-icon-type":
        this.expandIconType = DEFAULT_OPTIONS.expandIconType
        return
      case "show-copy":
        this.showCopy = DEFAULT_OPTIONS.showCopy
        return
      case "show-size":
        this.showSize = DEFAULT_OPTIONS.showSize
        return
      case "show-link":
        this.showLink = DEFAULT_OPTIONS.showLink
        return
      case "show-line-breaks":
        this.showLineBreaks = DEFAULT_OPTIONS.showLineBreaks
        return
      case "show-indent-guides":
        this.showIndentGuides = DEFAULT_OPTIONS.showIndentGuides
        return
      case "preserve-expanded":
        this.preserveExpanded = DEFAULT_OPTIONS.preserveExpanded
        return
      case "expand-empty":
        this.expandEmpty = DEFAULT_OPTIONS.expandEmpty
        return
      case "copy-with-key":
        this.copyWithKey = DEFAULT_OPTIONS.copyWithKey
        return
      case "readonly":
        this.readonly = DEFAULT_OPTIONS.readonly
        return
      case "enable-undo":
        this.enableUndo = DEFAULT_OPTIONS.enableUndo
        return
      case "max-undo-steps":
        this.maxUndoSteps = DEFAULT_OPTIONS.maxUndoSteps
        return
      case "array-chunk-size":
        this.arrayChunkSize = DEFAULT_OPTIONS.arrayChunkSize
        return
      default:
        return
    }
  }

  #applyTheme(theme: string | ThemeDefinition): void {
    if (this.#themeApplied && this.#options.theme === theme) return

    try {
      let resolved: string | ThemeDefinition = theme
      if (typeof theme === "string") {
        // Theme attributes may contain a JSON palette, like the viewer.
        const trimmed = theme.trim()
        if (trimmed.startsWith("{")) {
          const parsed: unknown = JSON.parse(trimmed)
          if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
            resolved = parsed as ThemeDefinition
          }
        }
      }

      const css = `${themeStyles(resolved)}:host{--je-fg:${themeForegroundColor(resolved)};}`
      if (this.#themeSheet) {
        this.#themeSheet.replaceSync(css)
      } else if (this.#themeStyleElement) {
        this.#themeStyleElement.textContent = css
      }
      this.#options.theme = resolved
      this.#themeApplied = true
    } catch (error) {
      this.#warn(`theme: ${(error as Error).message}`)
    }
  }

  #load(value: unknown, resetHistory: boolean): void {
    if (value === null || value === undefined) {
      this.#document = new JsonDocument(null)
      this.#initialData = undefined
      this.#hasData = false
      if (resetHistory) this.#history.clear()
      this.#cleanState = this.#history.currentState
      this.#renderer.setRoot(undefined)
      this.#renderer.setData(undefined, this.#options.preserveExpanded)
      this.#syncHistoryState()
      this.#syncDirty()
      return
    }

    let documentValue: JsonValue
    try {
      const parsed = this.#parseData(value)
      assertJsonValue(parsed)
      if (this.#hasData && JSON.stringify(parsed) === JSON.stringify(this.#document.root)) {
        return
      }
      documentValue = typeof value === "string" ? parsed : cloneJsonValue(parsed)
      this.#initialData = cloneJsonValue(documentValue)
    } catch (error) {
      this.#warn(`data: ${(error as Error).message}`)
      return
    }

    this.#document = new JsonDocument(documentValue)
    if (resetHistory) this.#history.clear()
    this.#cleanState = this.#history.currentState
    this.#hasData = true
    this.#renderer.setRoot(documentValue)
    this.#renderer.setData(documentValue, this.#options.preserveExpanded)
    this.#syncHistoryState()
    this.#syncDirty()
  }

  #parseData(value: unknown): JsonValue {
    if (value === null || value === undefined) return null
    if (typeof value === "string") {
      const trimmed = value.trim()
      if (trimmed === "") return ""
      try {
        return JSON.parse(trimmed) as JsonValue
      } catch {
        return value
      }
    }
    return value as JsonValue
  }

  #isJson(value: unknown): value is JsonValue {
    try {
      assertJsonValue(value)
      return true
    } catch (error) {
      this.#warn(`value: ${(error as Error).message}`)
      return false
    }
  }

  #record(operation: Operation): void {
    this.#history.push(operation)
    this.#syncHistoryState()
    this.#syncDirty()
  }

  #syncHistoryState(): void {
    const allowHistory = this.#options.enableUndo && !this.#options.readonly
    this.#renderer.setHistoryState(allowHistory && this.#history.canUndo, allowHistory && this.#history.canRedo)
  }

  #syncDirty(): void {
    const dirty = this.#history.currentState !== this.#cleanState
    if (dirty === this.#dirty) return
    this.#dirty = dirty
    this.#emitDirty(dirty)
  }

  #warn(message: string): void {
    console.warn(`JsonEditor${this.id ? ` (${this.id})` : ""}: ${message}`)
  }

  // ---------------------------------------------------------------------------
  // Editing operations
  // ---------------------------------------------------------------------------

  #commitValue(pointer: string, value: JsonValue): void {
    try {
      const previous = this.#document.get(pointer)
      if (Object.is(previous, value)) {
        this.#renderer.setSelection(pointer, { emit: false })
        return
      }
      const operation = this.#document.set(pointer, value)
      this.#record(operation)
      this.#renderer.setRoot(this.#document.root)
      this.#renderer.updateLeafRow(pointer)
      this.#renderer.setSelection(pointer, { emit: false })
      this.#emitChange("update", pointer, value, operation.previous)
    } catch (error) {
      this.#warn(`update: ${(error as Error).message}`)
    }
  }

  #commitKey(pointer: string, nextKey: string): void {
    if (nextKey === "") {
      this.#warn("rename: A key must not be empty")
      return
    }

    try {
      if (lastSegment(pointer) === nextKey) return
      const parent = parentPointer(pointer)
      const value = this.#document.get(pointer)
      const operation = this.#document.rename(pointer, nextKey)
      this.#record(operation)
      this.#renderer.setRoot(this.#document.root)
      this.#renderer.refreshRow(parent)
      const nextPointer = childPointer(parent, nextKey)
      this.#renderer.setSelection(nextPointer, { emit: false })
      this.#emitChange("rename", nextPointer, value)
    } catch (error) {
      this.#warn(`rename: ${(error as Error).message}`)
    }
  }

  #addChild(pointer: string): void {
    try {
      const parent = this.#document.get(pointer)
      const parentPointerValue = pointer
      const value: JsonValue = ""
      let key: string

      if (Array.isArray(parent)) {
        key = String(parent.length)
      } else if (isJsonObject(parent)) {
        key = uniqueKey(parent)
      } else {
        this.#warn("add: only objects and arrays can contain children")
        return
      }

      const newPointer = childPointer(parentPointerValue, key)
      const operation = this.#document.insert(newPointer, value)
      this.#record(operation)
      this.#renderer.setRoot(this.#document.root)
      this.#renderer.refreshRow(parentPointerValue)
      this.#renderer.expandTo(operation.pointer)
      this.#renderer.setSelection(operation.pointer, { focus: true, emit: false })
      this.#emitChange("insert", operation.pointer, value)

      if (Array.isArray(parent)) {
        this.#renderer.beginEditValue(operation.pointer)
      } else {
        this.#renderer.beginEditKey(operation.pointer)
      }
    } catch (error) {
      this.#warn(`add: ${(error as Error).message}`)
    }
  }

  #deletePointer(pointer: string): void {
    if (pointer === "") {
      this.#warn("delete: the root value cannot be deleted")
      return
    }

    try {
      const parent = parentPointer(pointer)
      const value = this.#document.get(pointer)
      const operation = this.#document.delete(pointer)
      this.#record(operation)
      this.#renderer.setRoot(this.#document.root)
      this.#renderer.refreshRow(parent)
      this.#renderer.setSelection(parent, { focus: true, emit: false })
      this.#emitChange("delete", pointer, value)
    } catch (error) {
      this.#warn(`delete: ${(error as Error).message}`)
    }
  }

  #duplicate(pointer: string): void {
    if (pointer === "") {
      this.#warn("duplicate: the root value cannot be duplicated")
      return
    }

    try {
      const value = cloneJsonValue(this.#document.get(pointer))
      const parent = parentPointer(pointer)
      const parentValue = this.#document.get(parent)
      let target: string

      if (Array.isArray(parentValue)) {
        target = childPointer(parent, Number(lastSegment(pointer)) + 1)
      } else if (isJsonObject(parentValue)) {
        target = childPointer(parent, uniqueKey(parentValue, `${lastSegment(pointer)}Copy`))
      } else {
        this.#warn("duplicate: unsupported parent")
        return
      }

      const operation = this.#document.insert(target, value)
      this.#record(operation)
      this.#renderer.setRoot(this.#document.root)
      this.#renderer.refreshRow(parent)
      this.#renderer.expandTo(operation.pointer)
      this.#renderer.setSelection(operation.pointer, { focus: true, emit: false })
      this.#emitChange("insert", operation.pointer, value)
    } catch (error) {
      this.#warn(`duplicate: ${(error as Error).message}`)
    }
  }

  #changeType(pointer: string, type: JsonType): void {
    try {
      const previous = this.#document.get(pointer)
      if (jsonTypeOf(previous) === type) return
      const value = convertValue(previous, type)
      const operation = this.#document.set(pointer, value)
      this.#record(operation)
      this.#renderer.setRoot(this.#document.root)
      this.#renderer.refreshRow(pointer)
      this.#renderer.setSelection(pointer, { emit: false })
      this.#emitChange("typechange", pointer, value, previous)
    } catch (error) {
      this.#warn(`type: ${(error as Error).message}`)
    }
  }

  #reset(): void {
    const initial = this.#initialData === undefined ? undefined : cloneJsonValue(this.#initialData)
    this.#document = new JsonDocument(initial ?? null)
    this.#history.clear()
    this.#cleanState = this.#history.currentState
    this.#renderer.setRoot(initial)
    this.#renderer.setData(initial, this.#options.preserveExpanded)
    this.#syncHistoryState()
    this.#syncDirty()
    this.#emitChange("reset", "", this.#document.root)
  }

  // ---------------------------------------------------------------------------
  // Events
  // ---------------------------------------------------------------------------

  #emitChange(operation: ChangeOperation, pointer: string, value?: JsonValue, previous?: JsonValue): void {
    const detail: JsonChangeDetail = {
      operation,
      pointer,
      data: this.#document.root,
    }
    if (value !== undefined) detail.value = value
    if (previous !== undefined) detail.previous = previous
    this.dispatchEvent(new CustomEvent<JsonChangeDetail>("json-change", { detail, bubbles: true, composed: true }))
  }

  #emitOperationChange(operation: Operation, type: "undo" | "redo"): void {
    const pointer = operationPointer(operation, type)
    let value: JsonValue | undefined
    try {
      value = this.#document.get(pointer)
    } catch {
      value = undefined
    }
    this.#emitChange(type, pointer, value)
  }

  #emitInput(pointer: string, raw: string, value: JsonValue | undefined, valid: boolean): void {
    const detail: JsonInputDetail = { pointer, raw, valid }
    if (value !== undefined) detail.value = value
    this.dispatchEvent(new CustomEvent<JsonInputDetail>("json-input", { detail, bubbles: true, composed: true }))
  }

  #emitDirty(dirty: boolean): void {
    const detail: JsonDirtyDetail = { dirty }
    this.dispatchEvent(new CustomEvent<JsonDirtyDetail>("json-dirty", { detail, bubbles: true, composed: true }))
  }

  #emitSelection(pointer: string | null): void {
    let value: JsonValue | null = null
    if (pointer !== null) {
      try {
        value = this.#document.get(pointer)
      } catch {
        value = null
      }
    }
    const detail: JsonSelectionDetail = { pointer, value }
    this.dispatchEvent(
      new CustomEvent<JsonSelectionDetail>("json-selection", { detail, bubbles: true, composed: true })
    )
  }
}

function convertValue(value: JsonValue, type: JsonType): JsonValue {
  switch (type) {
    case "string":
      if (typeof value === "string") return value
      if (isContainer(value)) return ""
      return String(value)
    case "number": {
      if (typeof value === "number") return value
      if (typeof value === "string") {
        const parsed = parseJsonNumber(value)
        if (parsed !== null) return parsed
      }
      return 0
    }
    case "boolean":
      if (typeof value === "boolean") return value
      if (typeof value === "string") {
        if (value.trim() === "true") return true
        if (value.trim() === "false") return false
      }
      return Boolean(value)
    case "null":
      return null
    case "object":
      return isJsonObject(value) ? value : {}
    case "array":
      return Array.isArray(value) ? value : []
    default:
      return value
  }
}

function operationPointer(operation: Operation, direction: "undo" | "redo"): string {
  switch (operation.kind) {
    case "rename":
      return childPointer(operation.parent, direction === "undo" ? operation.previousKey : operation.nextKey)
    default:
      return operation.pointer
  }
}

if (typeof customElements !== "undefined" && !customElements.get("andypf-json-editor")) {
  customElements.define("andypf-json-editor", JsonEditor)
}

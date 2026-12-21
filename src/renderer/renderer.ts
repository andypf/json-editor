import { childPointer, getAt, parentPointer, parsePointer } from "../json-pointer.js"
import type { JsonEditorOptions, JsonType, JsonValue, SearchMatch } from "../types.js"
import { displayTypeOf, isContainer, isJsonObject, isUrl, jsonTypeOf, parseJsonNumber } from "../value.js"
import { createRow, formatValue, type RowView } from "./row.js"
import { Toolbar } from "./toolbar.js"

export interface RendererCallbacks {
  onSelect: (pointer: string | null) => void
  onToggle: (pointer: string, expanded: boolean) => void
  onCommitValue: (pointer: string, value: JsonValue) => void
  onCommitKey: (pointer: string, nextKey: string) => void
  onInput: (pointer: string, raw: string, value: JsonValue | undefined, valid: boolean) => void
  onAddChild: (pointer: string) => void
  onDelete: (pointer: string) => void
  onDuplicate: (pointer: string) => void
  onChangeType: (pointer: string, type: JsonType) => void
  onUndo: () => void
  onRedo: () => void
  onReset: () => void
  onIndentChange: (indent: number) => void
  onExpandedChange: (expanded: number) => void
  onShowDetailsChange: (show: boolean) => void
}

interface EditState {
  row: RowView
  input: HTMLInputElement | HTMLTextAreaElement
  mode: "value" | "key"
  original: HTMLElement
  settled: boolean
  error: HTMLElement | null
}

type ParseResult = { ok: true; value: JsonValue } | { ok: false; message: string }

const TYPE_CHOICES: readonly JsonType[] = ["string", "number", "boolean", "null", "object", "array"]

/**
 * DOM renderer and interaction layer for the editor.
 *
 * Rows are materialized lazily: collapsed subtrees do not exist in the DOM.
 * All row interactions use event delegation on the container, so large trees
 * do not allocate one listener per node.
 */
export class Renderer {
  readonly #shadowRoot: ShadowRoot
  readonly #container: HTMLDivElement
  readonly #content: HTMLDivElement
  readonly #callbacks: RendererCallbacks
  #options: JsonEditorOptions
  #root: JsonValue | undefined = undefined
  #rows = new Map<string, RowView>()
  #explicitExpanded = new Map<string, boolean>()
  #selected: string | null = null
  #editing: EditState | null = null
  #menu: HTMLDivElement | null = null
  #menuCleanup: (() => void) | null = null
  #toolbar: Toolbar | null = null
  #canUndo = false
  #canRedo = false
  #searchTerm = ""
  #searchMatches: SearchMatch[] = []
  #currentMatch = -1

  constructor(shadowRoot: ShadowRoot, options: JsonEditorOptions, callbacks: RendererCallbacks) {
    this.#shadowRoot = shadowRoot
    this.#options = { ...options }
    this.#callbacks = callbacks

    const container = document.createElement("div")
    container.className = "container"
    container.setAttribute("part", "container")
    this.#container = container

    const content = document.createElement("div")
    content.className = "editor-content"
    content.setAttribute("part", "content")
    content.setAttribute("role", "tree")
    content.setAttribute("aria-label", "JSON editor")
    this.#content = content

    container.appendChild(content)
    shadowRoot.appendChild(container)

    container.addEventListener("click", this.#handleClick)
    container.addEventListener("dblclick", this.#handleDoubleClick)
    container.addEventListener("keydown", this.#handleKeyDown)
    container.addEventListener("focusin", this.#handleFocusIn)

    this.#applyOptions()
  }

  // -------------------------------------------------------------------------
  // Public API used by the custom element
  // -------------------------------------------------------------------------

  setOptions(options: JsonEditorOptions): void {
    this.#options = { ...options }
    this.#applyOptions()
  }

  setRoot(root: JsonValue | undefined): void {
    this.#root = root
  }

  setHistoryState(canUndo: boolean, canRedo: boolean): void {
    this.#canUndo = canUndo
    this.#canRedo = canRedo
    this.#toolbar?.setState({ canUndo, canRedo })
  }

  setData(root: JsonValue | undefined, preserveExpanded: boolean): void {
    this.#root = root
    this.#selected = null
    if (!preserveExpanded) {
      this.#explicitExpanded.clear()
    }
    this.#searchTerm = ""
    this.#searchMatches = []
    this.#currentMatch = -1
    this.#toolbar?.setSearchTerm("")
    this.#toolbar?.setSearchInfo({ current: -1, total: 0 })
    this.render()
  }

  render(): void {
    const active = this.#shadowRoot.activeElement
    const restoreFocus = active !== null && this.#content.contains(active) && this.#editing === null
    this.#cancelEdit()
    this.#closeMenu()
    this.#clearHighlights()
    this.#rows.clear()
    this.#content.replaceChildren()

    if (this.#root === undefined) {
      this.#selected = null
      const empty = document.createElement("div")
      empty.className = "empty-state"
      empty.textContent = "No JSON data"
      this.#content.appendChild(empty)
      this.#syncToolbar()
      return
    }

    if (this.#selected !== null && !this.#pointExists(this.#selected)) {
      this.#selected = null
    }

    const rootRow = this.#createRow("", null, false, this.#root, 0)
    this.#content.appendChild(rootRow.element)
    if (rootRow.hasChildren && rootRow.expanded) {
      this.#materialize(rootRow)
    }
    this.#syncTail(rootRow)

    if (this.#selected !== null) {
      const row = this.#rows.get(this.#selected)
      if (row) {
        this.#applySelectionClasses(row, true)
      } else {
        this.#selected = null
      }
    }
    if (this.#selected === null) {
      rootRow.element.tabIndex = 0
    }

    if (restoreFocus) {
      const focusRow = this.#selected !== null ? this.#rows.get(this.#selected) : rootRow
      focusRow?.element.focus({ preventScroll: true })
    }

    if (this.#searchTerm) {
      this.search(this.#searchTerm, false)
    }

    this.#syncToolbar()
  }

  refreshRow(pointer: string): void {
    if (this.#root === undefined) return
    const row = this.#rows.get(pointer)
    if (!row) {
      this.render()
      return
    }

    const parent = row.element.parentElement
    if (!parent) {
      this.render()
      return
    }

    const active = this.#shadowRoot.activeElement
    const restoreFocus = active !== null && row.element.contains(active)

    this.#removeDescendants(row)
    const value = getAt(this.#root, pointer)
    const nextRow = this.#createRow(pointer, row.key, row.keyIsIndex, value, row.level)
    parent.replaceChild(nextRow.element, row.element)

    if (nextRow.hasChildren && nextRow.expanded) {
      this.#materialize(nextRow)
    }
    this.#syncTail(nextRow)

    if (restoreFocus) {
      const focusRow = this.#selected !== null ? this.#rows.get(this.#selected) : nextRow
      focusRow?.element.focus({ preventScroll: true })
    }

    if (this.#searchTerm) {
      this.search(this.#searchTerm, false)
    }

    this.#syncToolbar()
  }

  updateLeafRow(pointer: string): void {
    if (this.#root === undefined) return
    const row = this.#rows.get(pointer)
    if (!row) {
      if (this.#searchTerm) this.search(this.#searchTerm, false)
      return
    }
    const value = getAt(this.#root, pointer)
    const nextType = jsonTypeOf(value)
    if (isContainer(value) || row.type !== nextType || isUrl(row.value) !== isUrl(value)) {
      this.refreshRow(pointer)
      return
    }

    row.value = value
    row.type = nextType
    const displayType = displayTypeOf(value)
    if (row.valueWrapper) {
      row.valueWrapper.className = `value ${displayType}`
    }
    if (row.valueElement) {
      row.valueElement.textContent = formatValue(value)
    }
    if (row.typeElement) {
      row.typeElement.textContent = displayType
    }

    if (this.#searchTerm) {
      this.search(this.#searchTerm, false)
    }
  }

  setSelection(pointer: string | null, { focus = false, emit = true } = {}): void {
    const next = pointer !== null && this.#rows.has(pointer) ? pointer : null
    if (this.#selected === next) {
      if (next !== null) {
        const row = this.#rows.get(next)
        if (row) {
          this.#applySelectionClasses(row, true)
          if (focus) row.element.focus({ preventScroll: true })
        }
      }
      return
    }

    if (this.#selected !== null) {
      const previous = this.#rows.get(this.#selected)
      if (previous) this.#applySelectionClasses(previous, false)
    }

    this.#selected = next
    if (next !== null) {
      const row = this.#rows.get(next)
      if (row) {
        this.#applySelectionClasses(row, true)
        if (focus) row.element.focus({ preventScroll: true })
      }
    }

    if (emit) this.#callbacks.onSelect(next)
  }

  get selection(): string | null {
    return this.#selected
  }

  beginEditValue(pointer: string): void {
    if (this.#options.readonly) return
    const row = this.#rows.get(pointer)
    if (!row || row.hasChildren || !row.valueElement) return

    this.setSelection(pointer, { focus: false })

    if (row.type === "boolean") {
      this.#callbacks.onCommitValue(pointer, !(row.value as boolean))
      return
    }
    if (row.type === "null") {
      this.#openTypeMenu(row, row.valueElement)
      return
    }

    this.#cancelEdit()

    const multiline = row.type === "string"
    const input = this.#createInput("value", String(row.value), `Edit value at ${pointer || "root"}`, multiline)
    row.valueElement.style.display = "none"
    row.valueElement.after(input)
    row.element.classList.add("editing")

    this.#editing = {
      row,
      input,
      mode: "value",
      original: row.valueElement,
      settled: false,
      error: null,
    }

    input.addEventListener("keydown", this.#handleEditKeyDown)
    input.addEventListener("blur", this.#handleEditBlur)
    input.addEventListener("input", this.#handleEditInput)
    this.#adjustInputSize(input)
    input.focus()
    if (input instanceof HTMLTextAreaElement && input.value.length > 80) {
      input.setSelectionRange(input.value.length, input.value.length)
    } else {
      input.select()
    }
  }

  beginEditKey(pointer: string): void {
    if (this.#options.readonly) return
    const row = this.#rows.get(pointer)
    if (!row || row.key === null || row.keyIsIndex || !row.keyElement) return

    this.setSelection(pointer, { focus: false })
    this.#cancelEdit()

    const input = this.#createInput("key", row.key, `Rename property ${row.key}`)
    row.keyElement.style.display = "none"
    row.keyElement.after(input)
    row.element.classList.add("editing")

    this.#editing = {
      row,
      input,
      mode: "key",
      original: row.keyElement,
      settled: false,
      error: null,
    }

    input.addEventListener("keydown", this.#handleEditKeyDown)
    input.addEventListener("blur", this.#handleEditBlur)
    input.addEventListener("input", this.#handleEditInput)
    this.#adjustInputSize(input)
    input.focus()
    input.select()
  }

  expandTo(pointer: string): void {
    this.#expandTo(pointer)
  }

  resetExpansion(): void {
    this.#explicitExpanded.clear()
  }

  search(term: string, scroll = true): void {
    this.#searchTerm = term.trim()
    this.#toolbar?.setSearchTerm(term)
    this.#clearHighlights()

    if (!this.#searchTerm) {
      this.#searchMatches = []
      this.#currentMatch = -1
      this.#toolbar?.setSearchTerm("")
      this.#toolbar?.setSearchInfo({ current: -1, total: 0 })
      return
    }

    if (this.#root === undefined) return

    const matches = this.#collectMatches(this.#root, this.#searchTerm)
    this.#searchMatches = matches

    for (const match of matches) {
      this.#expandTo(match.pointer)
      this.#highlightMatch(match)
    }

    this.#currentMatch = -1
    this.#updateCurrentMatch(scroll)
    this.#toolbar?.setSearchInfo({ current: this.#currentMatch, total: matches.length })
  }

  navigateSearch(direction: 1 | -1): void {
    if (this.#searchMatches.length === 0) return
    if (this.#currentMatch < 0) {
      this.#currentMatch = direction > 0 ? 0 : this.#searchMatches.length - 1
    } else {
      this.#currentMatch = (this.#currentMatch + direction + this.#searchMatches.length) % this.#searchMatches.length
    }
    this.#updateCurrentMatch(true)
    this.#toolbar?.setSearchInfo({
      current: this.#currentMatch,
      total: this.#searchMatches.length,
    })
  }

  destroy(): void {
    this.#cancelEdit()
    this.#closeMenu()
  }

  // -------------------------------------------------------------------------
  // Options, toolbar and classes
  // -------------------------------------------------------------------------

  #applyOptions(): void {
    const options = this.#options
    this.#container.classList.toggle("show-size", options.showSize)
    this.#container.classList.toggle("show-data-types", options.showDataTypes)
    this.#container.classList.toggle("show-copy", options.showCopy)
    this.#container.classList.toggle("show-link", options.showLink)
    this.#container.classList.toggle("show-line-breaks", options.showLineBreaks)
    this.#container.classList.toggle("hide-indent-guides", !options.showIndentGuides)
    this.#container.classList.toggle("readonly", options.readonly)
    this.#container.classList.remove("expand-icon-arrow", "expand-icon-square", "expand-icon-circle")
    this.#container.classList.add(`expand-icon-${options.expandIconType}`)
    this.#container.style.setProperty("--indent-step", `${Math.max(0, options.indent) * 5}px`)

    if (options.readonly) {
      this.#cancelEdit()
      this.#closeMenu()
    }

    this.#syncToolbar()
  }

  #syncToolbar(): void {
    if (!this.#options.showToolbar) {
      this.#closeMenu()
      if (this.#toolbar) {
        this.#toolbar.element.remove()
        this.#toolbar = null
      }
      return
    }

    if (!this.#toolbar) {
      this.#toolbar = new Toolbar(
        {
          indent: this.#options.indent,
          expanded: this.#numericExpanded(),
          showDetails: this.#options.showDataTypes || this.#options.showSize,
          canUndo: this.#canUndo,
          canRedo: this.#canRedo,
          readonly: this.#options.readonly,
        },
        {
          onUndo: this.#callbacks.onUndo,
          onRedo: this.#callbacks.onRedo,
          onReset: this.#callbacks.onReset,
          onExpandedChange: this.#callbacks.onExpandedChange,
          onIndentChange: this.#callbacks.onIndentChange,
          onShowDetailsChange: this.#callbacks.onShowDetailsChange,
          onSearch: (term) => this.search(term),
          onNavigate: (direction) => this.navigateSearch(direction),
        }
      )
      this.#container.insertBefore(this.#toolbar.element, this.#content)
    }

    this.#toolbar.setState({
      indent: this.#options.indent,
      expanded: this.#numericExpanded(),
      showDetails: this.#options.showDataTypes || this.#options.showSize,
      canUndo: this.#canUndo,
      canRedo: this.#canRedo,
      readonly: this.#options.readonly,
    })
    this.#toolbar.setSearchTerm(this.#searchTerm)
    this.#toolbar.setSearchInfo({
      current: this.#currentMatch,
      total: this.#searchMatches.length,
    })
  }

  #numericExpanded(): number {
    if (typeof this.#options.expanded === "number") return this.#options.expanded
    return this.#options.expanded ? this.#maxLevel() : 0
  }

  #maxLevel(): number {
    let maximum = 0
    for (const row of this.#rows.values()) {
      maximum = Math.max(maximum, row.level)
    }
    return maximum
  }

  // -------------------------------------------------------------------------
  // Row creation and lazy materialization
  // -------------------------------------------------------------------------

  #createRow(pointer: string, key: string | null, keyIsIndex: boolean, value: JsonValue, level: number): RowView {
    const hasChildren = isContainer(value)
    const childCount = hasChildren ? (Array.isArray(value) ? value.length : Object.keys(value).length) : 0
    const isEmpty = hasChildren && childCount === 0
    const expanded = this.#isExpanded(pointer, level, hasChildren, isEmpty)

    const row = createRow({
      pointer,
      key,
      keyIsIndex,
      value,
      level,
      expanded,
      childCount,
    })
    this.#rows.set(pointer, row)
    return row
  }

  #isExpanded(pointer: string, level: number, hasChildren: boolean, isEmpty: boolean): boolean {
    if (!hasChildren) return false
    const explicit = this.#explicitExpanded.get(pointer)
    if (explicit !== undefined) return explicit
    if (isEmpty && !this.#options.expandEmpty) return false
    return (
      this.#options.expanded === true || (typeof this.#options.expanded === "number" && level < this.#options.expanded)
    )
  }

  #materialize(row: RowView): void {
    if (!row.hasChildren || row.materialized) return
    row.materialized = true
    this.#appendChildren(row, this.#chunkSize())
  }

  #appendChildren(row: RowView, count: number): void {
    if (!row.hasChildren) return
    const container = row.value
    if (!isContainer(container)) return
    if (!row.entryKeys) {
      row.entryKeys = Array.isArray(container) ? container.map((_, index) => String(index)) : Object.keys(container)
    }

    const limit = Math.min(row.entryKeys.length, row.renderedChildren + Math.max(1, count))
    for (let index = row.renderedChildren; index < limit; index += 1) {
      const key = row.entryKeys[index]
      const value = Array.isArray(container) ? (container[Number(key)] as JsonValue) : (container[key] as JsonValue)
      const child = this.#createRow(childPointer(row.pointer, key), key, Array.isArray(container), value, row.level + 1)
      row.children.push(child)
      this.#insertChild(row, child.element)
      if (child.hasChildren && child.expanded) {
        this.#materialize(child)
      }
    }

    row.renderedChildren = limit
    this.#syncTail(row)
  }

  #insertChild(row: RowView, element: HTMLElement): void {
    row.childrenContainer.insertBefore(element, row.loadMore)
  }

  #syncTail(row: RowView): void {
    const total = row.entryKeys?.length ?? row.childCount
    const remaining = total - row.renderedChildren

    if (row.expanded && row.hasChildren && remaining > 0) {
      if (!row.loadMore) {
        row.loadMore = document.createElement("div")
        row.loadMore.className = "load-more"
        const button = document.createElement("button")
        button.type = "button"
        button.className = "load-more-button"
        button.addEventListener("click", (event) => {
          event.stopPropagation()
          this.#appendChildren(row, this.#chunkSize())
        })
        row.loadMore.appendChild(button)
      }
      const button = row.loadMore.querySelector("button")
      if (button) {
        button.textContent = `Show ${Math.min(this.#chunkSize(), remaining)} more of ${total}`
      }
      row.childrenContainer.appendChild(row.loadMore)
    } else if (row.loadMore) {
      row.loadMore.remove()
      row.loadMore = null
    }

    if (row.expanded && row.hasChildren) {
      if (!row.rowClosing) {
        row.rowClosing = document.createElement("span")
        row.rowClosing.className = "closing-parenthesis"
        row.rowClosing.dataset.role = "row-closing"
      }
      row.rowClosing.textContent = row.type === "array" ? "]" : "}"
      row.element.appendChild(row.rowClosing)
    } else if (row.rowClosing) {
      row.rowClosing.remove()
      row.rowClosing = null
    }
  }

  #chunkSize(): number {
    return Math.max(1, Math.floor(this.#options.arrayChunkSize))
  }

  #removeDescendants(row: RowView): void {
    for (const child of row.children) {
      this.#removeDescendants(child)
      this.#rows.delete(child.pointer)
    }
    row.children = []
  }

  // -------------------------------------------------------------------------
  // Expand / collapse
  // -------------------------------------------------------------------------

  #toggle(row: RowView, deep = false): void {
    if (!row.hasChildren) return
    const next = !row.expanded
    if (deep) {
      this.#setExpandedDeep(row, next)
    } else {
      this.#explicitExpanded.set(row.pointer, next)
      this.#applyExpanded(row, next, true)
    }
  }

  #applyExpanded(row: RowView, expanded: boolean, emit: boolean): void {
    row.expanded = expanded
    row.element.classList.toggle("expanded", expanded)
    row.element.setAttribute("aria-expanded", String(expanded))
    const iconWrapper = row.expandIcon?.parentElement
    if (iconWrapper) {
      iconWrapper.title = expanded ? "Collapse (Shift+Click to collapse all)" : "Expand (Shift+Click to expand all)"
    }
    if (expanded) {
      this.#materialize(row)
    }
    this.#syncTail(row)
    if (emit) this.#callbacks.onToggle(row.pointer, expanded)
  }

  #setExpandedDeep(row: RowView, expanded: boolean): void {
    this.#explicitExpanded.set(row.pointer, expanded)
    this.#applyExpanded(row, expanded, false)
    for (const child of [...row.children]) {
      if (child.hasChildren) this.#setExpandedDeep(child, expanded)
    }
  }

  #expandTo(pointer: string): void {
    let current = ""
    for (const segment of parsePointer(pointer)) {
      const row = this.#rows.get(current)
      if (!row || !row.hasChildren) return

      this.#explicitExpanded.set(current, true)
      if (!row.expanded) {
        this.#applyExpanded(row, true, false)
      } else {
        this.#materialize(row)
      }
      this.#ensureChildRendered(row, segment)
      current = childPointer(current, segment)
    }
  }

  #ensureChildRendered(row: RowView, segment: string): void {
    if (!row.entryKeys) this.#materialize(row)
    const index = row.entryKeys?.indexOf(segment) ?? -1
    if (index < 0) return

    while (row.renderedChildren <= index) {
      const before = row.renderedChildren
      this.#appendChildren(row, this.#chunkSize())
      if (row.renderedChildren === before) return
    }
  }

  // -------------------------------------------------------------------------
  // Selection and keyboard navigation
  // -------------------------------------------------------------------------

  #applySelectionClasses(row: RowView, selected: boolean): void {
    row.element.classList.toggle("selected", selected)
    row.element.setAttribute("aria-selected", String(selected))
    row.element.tabIndex = selected ? 0 : -1
  }

  #visibleRows(): RowView[] {
    const result: RowView[] = []
    const root = this.#rows.get("")
    if (!root) return result
    const walk = (row: RowView): void => {
      result.push(row)
      if (row.expanded) row.children.forEach(walk)
    }
    walk(root)
    return result
  }

  #moveSelection(delta: number, from: string | null = this.#selected): void {
    const rows = this.#visibleRows()
    if (rows.length === 0) return
    const index = rows.findIndex((row) => row.pointer === from)
    const nextIndex = index === -1 ? 0 : Math.min(Math.max(index + delta, 0), rows.length - 1)
    this.setSelection(rows[nextIndex].pointer, { focus: true })
  }

  #focusRelative(pointer: string, delta: number, startEditing: boolean): void {
    const rows = this.#visibleRows()
    const index = rows.findIndex((row) => row.pointer === pointer)
    if (index === -1) return
    const next = rows[index + delta]
    if (!next) return
    this.setSelection(next.pointer, { focus: true })
    if (startEditing && !next.hasChildren && (next.type === "string" || next.type === "number")) {
      this.beginEditValue(next.pointer)
    }
  }

  #handleFocusIn = (event: FocusEvent): void => {
    if (this.#editing) return
    const target = event.target
    if (!(target instanceof Element)) return
    const rowElement = target.closest<HTMLElement>(".data-row")
    if (!rowElement || rowElement.dataset.pointer === undefined) return
    if (this.#menu && this.#menu.contains(target)) return
    const pointer = rowElement.dataset.pointer
    if (pointer !== this.#selected) {
      this.setSelection(pointer, { emit: true })
    }
  }

  #handleKeyDown = (event: KeyboardEvent): void => {
    if (this.#editing) return
    if (event.defaultPrevented) return

    const target = event.target
    if (!(target instanceof Element)) return
    if (target.closest("input, textarea, button, select, a")) return
    if (this.#menu?.contains(target)) return

    const rowElement = target.closest<HTMLElement>(".data-row")
    if (!rowElement || rowElement.dataset.pointer === undefined) return
    const row = this.#rows.get(rowElement.dataset.pointer)
    if (!row) return

    const command = event.metaKey || event.ctrlKey
    if (command && event.key.toLowerCase() === "z") {
      event.preventDefault()
      if (event.shiftKey) this.#callbacks.onRedo()
      else this.#callbacks.onUndo()
      return
    }
    if (command && event.key.toLowerCase() === "y") {
      event.preventDefault()
      this.#callbacks.onRedo()
      return
    }
    if (command) return

    switch (event.key) {
      case "ArrowDown":
        event.preventDefault()
        this.#moveSelection(1, row.pointer)
        return
      case "ArrowUp":
        event.preventDefault()
        this.#moveSelection(-1, row.pointer)
        return
      case "ArrowRight":
        event.preventDefault()
        if (!row.hasChildren) return
        if (!row.expanded) {
          this.#explicitExpanded.set(row.pointer, true)
          this.#applyExpanded(row, true, true)
        } else if (row.children.length > 0) {
          this.setSelection(row.children[0].pointer, { focus: true })
        }
        return
      case "ArrowLeft":
        event.preventDefault()
        if (row.hasChildren && row.expanded) {
          this.#explicitExpanded.set(row.pointer, false)
          this.#applyExpanded(row, false, true)
        } else if (row.pointer !== "") {
          const parent = parentPointer(row.pointer)
          if (this.#rows.has(parent)) this.setSelection(parent, { focus: true })
        }
        return
      case "Enter":
        event.preventDefault()
        if (row.hasChildren) this.#toggle(row)
        else this.beginEditValue(row.pointer)
        return
      case " ":
        event.preventDefault()
        if (row.hasChildren) this.#toggle(row)
        return
      case "F2":
        event.preventDefault()
        this.beginEditKey(row.pointer)
        return
      case "Delete":
        event.preventDefault()
        if (!this.#options.readonly && row.pointer !== "") this.#callbacks.onDelete(row.pointer)
        return
      case "+":
        event.preventDefault()
        if (!this.#options.readonly && row.hasChildren) this.#callbacks.onAddChild(row.pointer)
        return
      case "Escape":
        this.#closeMenu()
        return
      default:
        return
    }
  }

  // -------------------------------------------------------------------------
  // Pointer interactions and row menu
  // -------------------------------------------------------------------------

  #handleClick = (event: MouseEvent): void => {
    const target = event.target
    if (!(target instanceof Element)) return
    if (target.closest("a")) return

    const rowElement = target.closest<HTMLElement>(".data-row")
    if (!rowElement || rowElement.dataset.pointer === undefined) return
    const row = this.#rows.get(rowElement.dataset.pointer)
    if (!row) return

    const actionElement = target.closest<HTMLElement>("[data-action]")
    const action = actionElement?.dataset.action
    if (action) {
      event.preventDefault()
      if (action === "toggle") {
        this.setSelection(row.pointer, { focus: true })
        this.#toggle(row, event.shiftKey)
      } else if (action === "add") {
        this.setSelection(row.pointer, { focus: true })
        this.#callbacks.onAddChild(row.pointer)
      } else if (action === "copy") {
        void this.#copyRow(row)
      } else if (action === "menu" && actionElement) {
        this.setSelection(row.pointer, { focus: true })
        this.#openMenu(row, actionElement)
      }
      return
    }

    if (target.closest('[data-role="type"]')) {
      this.setSelection(row.pointer, { focus: true })
      if (!this.#options.readonly) this.#openTypeMenu(row, target)
      return
    }

    if (target.closest('[data-role="value"]')) {
      const wasSelected = this.#selected === row.pointer
      this.setSelection(row.pointer, { focus: true })
      if (!this.#options.readonly) {
        // A boolean should not change on the first click that only selects it.
        if (row.type === "boolean" && !wasSelected) return
        this.beginEditValue(row.pointer)
      }
      return
    }

    this.setSelection(row.pointer, { focus: true })
  }

  #handleDoubleClick = (event: MouseEvent): void => {
    const target = event.target
    if (!(target instanceof Element)) return

    const rowElement = target.closest<HTMLElement>(".data-row")
    if (!rowElement || rowElement.dataset.pointer === undefined) return
    const row = this.#rows.get(rowElement.dataset.pointer)
    if (!row) return

    if (target.closest('[data-role="key"]')) {
      event.preventDefault()
      this.beginEditKey(row.pointer)
      return
    }
    if (target.closest('[data-role="value"]')) {
      event.preventDefault()
      // Boolean/null values are handled by the click flow; do not toggle twice.
      if (row.type !== "boolean" && row.type !== "null") {
        this.beginEditValue(row.pointer)
      }
      return
    }
    if (row.hasChildren && !target.closest("button, a, [data-action], .expand, .ellipsis")) {
      event.preventDefault()
      this.#toggle(row)
    }
  }

  #openTypeMenu(row: RowView, anchor: Element): void {
    if (this.#options.readonly) return
    this.#openMenu(row, anchor, true)
  }

  #openMenu(row: RowView, anchor: Element, typeSectionOnly = false): void {
    this.#closeMenu()

    const menu = document.createElement("div")
    menu.className = "row-menu"
    menu.setAttribute("role", "menu")
    menu.dataset.pointer = row.pointer

    if (!typeSectionOnly) {
      if (row.pointer !== "") {
        this.#addMenuItem(menu, "Duplicate", () => this.#callbacks.onDuplicate(row.pointer))
      }
      this.#addMenuItem(menu, "Copy JSON", () => void this.#copyRow(row))
      if (row.pointer !== "") {
        this.#addMenuItem(menu, "Delete", () => this.#callbacks.onDelete(row.pointer), true)
      }
      const separator = document.createElement("div")
      separator.className = "row-menu-separator"
      menu.appendChild(separator)
    }

    const label = document.createElement("div")
    label.className = "row-menu-label"
    label.textContent = "Type"
    menu.appendChild(label)

    const typeRow = document.createElement("div")
    typeRow.className = "row-menu-types"
    for (const type of TYPE_CHOICES) {
      const button = document.createElement("button")
      button.type = "button"
      button.className = "row-menu-type"
      button.dataset.type = type
      button.textContent = type
      button.setAttribute("aria-pressed", String(row.type === type))
      button.classList.toggle("active", row.type === type)
      button.addEventListener("click", () => {
        this.#closeMenu()
        this.#callbacks.onChangeType(row.pointer, type)
        this.#focusAfterAction(row.pointer)
      })
      typeRow.appendChild(button)
    }
    menu.appendChild(typeRow)

    menu.style.position = "fixed"
    menu.style.visibility = "hidden"
    this.#shadowRoot.appendChild(menu)

    menu.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        event.preventDefault()
        this.#closeMenu()
        this.setSelection(row.pointer, { focus: true })
        return
      }
      if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return
      event.preventDefault()
      const buttons = Array.from(menu.querySelectorAll<HTMLButtonElement>("button"))
      const active = this.#shadowRoot.activeElement
      const index = buttons.indexOf(active as HTMLButtonElement)
      const direction = event.key === "ArrowDown" ? 1 : -1
      const next = buttons[(index + direction + buttons.length) % buttons.length]
      next?.focus()
    })

    const rect = anchor.getBoundingClientRect()
    const viewportWidth = typeof window === "undefined" ? 1024 : window.innerWidth
    const viewportHeight = typeof window === "undefined" ? 768 : window.innerHeight
    const menuRect = menu.getBoundingClientRect()
    menu.style.left = `${Math.max(8, Math.min(rect.left, viewportWidth - menuRect.width - 8))}px`
    menu.style.top = `${Math.max(8, Math.min(rect.bottom + 4, viewportHeight - menuRect.height - 8))}px`
    menu.style.visibility = ""

    const onPointerDown = (event: Event): void => {
      if (!event.composedPath().includes(menu)) this.#closeMenu()
    }
    document.addEventListener("pointerdown", onPointerDown, true)
    this.#menuCleanup = () => document.removeEventListener("pointerdown", onPointerDown, true)
    this.#menu = menu

    const firstButton = menu.querySelector<HTMLButtonElement>("button")
    firstButton?.focus()
  }

  #addMenuItem(menu: HTMLDivElement, label: string, action: () => void, danger = false): void {
    const button = document.createElement("button")
    button.type = "button"
    button.className = `row-menu-item${danger ? " danger" : ""}`
    button.setAttribute("role", "menuitem")
    button.textContent = label
    button.addEventListener("click", () => {
      const pointer = menu.dataset.pointer ?? ""
      this.#closeMenu()
      action()
      this.#focusAfterAction(pointer)
    })
    menu.appendChild(button)
  }

  #focusAfterAction(preferred: string): void {
    const pointer =
      this.#selected !== null && this.#rows.has(this.#selected)
        ? this.#selected
        : this.#rows.has(preferred)
          ? preferred
          : ""
    if (this.#rows.has(pointer)) {
      this.setSelection(pointer, { focus: true, emit: false })
      return
    }
    this.#rows.get("")?.element.focus({ preventScroll: true })
  }

  #closeMenu(): void {
    this.#menuCleanup?.()
    this.#menuCleanup = null
    this.#menu?.remove()
    this.#menu = null
  }

  async #copyRow(row: RowView): Promise<void> {
    const indent = Math.max(0, Math.floor(this.#options.indent))
    let text = JSON.stringify(row.value, null, indent)
    if (text === undefined) text = "null"

    if (this.#options.copyWithKey && row.key !== null) {
      const keyText = row.keyIsIndex ? row.key : JSON.stringify(row.key)
      text = `${keyText}: ${text}`
    }

    await this.#writeClipboard(text)
  }

  async #writeClipboard(text: string): Promise<void> {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text)
        return
      }
    } catch {
      // Fall through to the legacy path.
    }

    try {
      const area = document.createElement("textarea")
      area.value = text
      area.style.position = "fixed"
      area.style.opacity = "0"
      this.#shadowRoot.appendChild(area)
      area.select()
      if (typeof document.execCommand === "function") {
        document.execCommand("copy")
      }
      area.remove()
    } catch {
      // Clipboard access is best effort.
    }
  }

  // -------------------------------------------------------------------------
  // Inline editing
  // -------------------------------------------------------------------------

  #createInput(
    kind: "value" | "key",
    value: string,
    ariaLabel: string,
    multiline = false
  ): HTMLInputElement | HTMLTextAreaElement {
    const input = multiline ? document.createElement("textarea") : document.createElement("input")
    if (input instanceof HTMLTextAreaElement) {
      input.rows = 1
      input.wrap = "soft"
    } else {
      input.type = "text"
    }
    input.className = `editor-input ${kind}-input`
    input.value = value
    input.autocomplete = "off"
    input.spellcheck = false
    input.setAttribute("aria-label", ariaLabel)
    this.#adjustInputSize(input)
    return input
  }

  #adjustInputSize(input: HTMLInputElement | HTMLTextAreaElement): void {
    if (input.tagName === "TEXTAREA") {
      const textarea = input as HTMLTextAreaElement
      const longestLine = textarea.value.split("\n").reduce((longest, line) => Math.max(longest, line.length), 0)
      textarea.style.width = `min(${Math.min(60, Math.max(8, longestLine + 1))}ch, 100%)`
      textarea.style.height = "auto"
      const height = textarea.scrollHeight
      if (height > 0) {
        const maximum = 220
        textarea.style.height = `${Math.min(height, maximum)}px`
        textarea.style.overflowY = height > maximum ? "auto" : "hidden"
      }
      return
    }
    input.style.width = `min(${Math.max(4, input.value.length + 1)}ch, 100%)`
  }

  #handleEditInput = (): void => {
    const state = this.#editing
    if (!state) return
    this.#adjustInputSize(state.input)
    state.input.classList.remove("invalid")
    state.input.removeAttribute("aria-invalid")
    if (state.error) {
      state.error.remove()
      state.error = null
    }
    state.row.element.classList.remove("invalid")

    if (state.mode === "value") {
      const result = this.#parseValue(state.row, state.input.value)
      this.#callbacks.onInput(state.row.pointer, state.input.value, result.ok ? result.value : undefined, result.ok)
    }
  }

  #handleEditKeyDown = (event: Event): void => {
    const state = this.#editing
    if (!state) return
    const keyboardEvent = event as KeyboardEvent

    // Do not commit while an IME composition is active.
    if (keyboardEvent.isComposing) return

    if (keyboardEvent.key === "Enter") {
      // Shift+Enter inserts a line break in multiline string values.
      if (state.input.tagName === "TEXTAREA" && keyboardEvent.shiftKey) return
      keyboardEvent.preventDefault()
      keyboardEvent.stopPropagation()
      this.#commitEdit()
      return
    }
    if (keyboardEvent.key === "Escape") {
      keyboardEvent.preventDefault()
      keyboardEvent.stopPropagation()
      const pointer = state.row.pointer
      this.#cancelEdit()
      this.setSelection(pointer, { focus: true, emit: false })
      return
    }
    if (keyboardEvent.key === "Tab") {
      keyboardEvent.preventDefault()
      keyboardEvent.stopPropagation()
      const pointer = state.row.pointer
      const direction = keyboardEvent.shiftKey ? -1 : 1
      this.#commitEdit()
      // Stay in the field when validation failed.
      if (this.#editing) return
      if (state.mode === "value") {
        this.#focusRelative(pointer, direction, true)
      }
    }
  }

  #handleEditBlur = (): void => {
    if (!this.#editing || this.#editing.settled) return
    this.#commitEdit()
  }

  #commitEdit(): void {
    const state = this.#editing
    if (!state || state.settled) return

    const raw = state.input.value

    if (state.mode === "value") {
      const result = this.#parseValue(state.row, raw)
      if (!result.ok) {
        this.#markInvalid(state, result.message)
        return
      }
      state.settled = true
      this.#cleanupEdit()
      if (!Object.is(result.value, state.row.value)) {
        this.#callbacks.onCommitValue(state.row.pointer, result.value)
      }
      this.setSelection(state.row.pointer, { focus: true, emit: false })
      return
    }

    if (raw === "") {
      this.#markInvalid(state, "A key must not be empty")
      return
    }
    if (raw !== state.row.key) {
      const parentValue = this.#root === undefined ? null : getAt(this.#root, parentPointer(state.row.pointer))
      if (isJsonObject(parentValue) && Object.prototype.hasOwnProperty.call(parentValue, raw)) {
        this.#markInvalid(state, `Key "${raw}" already exists`)
        return
      }
    }

    state.settled = true
    this.#cleanupEdit()
    if (raw !== state.row.key) {
      this.#callbacks.onCommitKey(state.row.pointer, raw)
    }
    if (this.#selected !== null) {
      this.setSelection(this.#selected, { focus: true, emit: false })
    }
  }

  #parseValue(row: RowView, raw: string): ParseResult {
    switch (row.type) {
      case "string":
        return { ok: true, value: raw }
      case "number": {
        const number = parseJsonNumber(raw)
        if (number === null) return { ok: false, message: "Enter a valid number" }
        return { ok: true, value: number }
      }
      default:
        return { ok: false, message: "This value cannot be edited as text" }
    }
  }

  #markInvalid(state: EditState, message: string): void {
    state.input.classList.add("invalid")
    state.input.setAttribute("aria-invalid", "true")
    state.input.title = message
    state.row.element.classList.add("invalid")

    if (!state.error) {
      const error = document.createElement("span")
      error.className = "edit-error"
      error.setAttribute("role", "alert")
      state.input.after(error)
      state.error = error
    }
    state.error.textContent = message
  }

  #cleanupEdit(): void {
    const state = this.#editing
    if (!state) return

    state.input.removeEventListener("keydown", this.#handleEditKeyDown)
    state.input.removeEventListener("blur", this.#handleEditBlur)
    state.input.removeEventListener("input", this.#handleEditInput)
    state.error?.remove()
    if (state.original.isConnected) {
      state.original.style.display = ""
    }
    state.row.element.classList.remove("editing", "invalid")
    state.input.remove()
    this.#editing = null
  }

  #cancelEdit(): void {
    if (!this.#editing) return
    this.#editing.settled = true
    this.#cleanupEdit()
  }

  // -------------------------------------------------------------------------
  // Search
  // -------------------------------------------------------------------------

  #collectMatches(root: JsonValue, term: string): SearchMatch[] {
    const needle = term.toLowerCase()
    const matches: SearchMatch[] = []

    const visit = (value: JsonValue, pointer: string, key: string | null): void => {
      if (key !== null && key.toLowerCase().includes(needle)) {
        matches.push({ pointer, side: "key" })
      }

      if (isContainer(value)) {
        if (Array.isArray(value)) {
          value.forEach((child, index) => {
            visit(child, childPointer(pointer, String(index)), String(index))
          })
        } else {
          for (const [childKey, child] of Object.entries(value)) {
            visit(child, childPointer(pointer, childKey), childKey)
          }
        }
        return
      }

      const text = typeof value === "string" ? value : String(value)
      if (text.toLowerCase().includes(needle)) {
        matches.push({ pointer, side: "value" })
      }
    }

    visit(root, "", null)
    return matches
  }

  #highlightMatch(match: SearchMatch): void {
    const row = this.#rows.get(match.pointer)
    if (!row) return
    const element = match.side === "key" ? row.keyElement : row.valueElement
    element?.classList.add("match")
  }

  #clearHighlights(): void {
    for (const row of this.#rows.values()) {
      row.keyElement?.classList.remove("match", "current-match")
      row.valueElement?.classList.remove("match", "current-match")
    }
  }

  #updateCurrentMatch(scroll: boolean): void {
    for (const row of this.#rows.values()) {
      row.keyElement?.classList.remove("current-match")
      row.valueElement?.classList.remove("current-match")
    }

    const match = this.#searchMatches[this.#currentMatch]
    if (!match) return
    const row = this.#rows.get(match.pointer)
    if (!row) return
    const element = match.side === "key" ? row.keyElement : row.valueElement
    if (!element) return

    element.classList.add("current-match")
    if (scroll && typeof element.scrollIntoView === "function") {
      element.scrollIntoView({ block: "center", behavior: "smooth" })
    }
  }

  #pointExists(pointer: string): boolean {
    if (this.#root === undefined) return false
    try {
      getAt(this.#root, pointer)
      return true
    } catch {
      return false
    }
  }
}

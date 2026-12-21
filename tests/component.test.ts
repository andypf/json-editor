import { afterEach, describe, expect, it, vi } from "vitest"
import { JsonEditor } from "../src/index"
import type { JsonChangeDetail, JsonDirtyDetail, JsonInputDetail, JsonSelectionDetail } from "../src/types"

function mount(data?: unknown): JsonEditor {
  const editor = document.createElement("andypf-json-editor") as unknown as JsonEditor
  if (data !== undefined) editor.data = data
  document.body.appendChild(editor)
  return editor
}

function shadow(editor: JsonEditor): ShadowRoot {
  if (!editor.shadowRoot) throw new Error("Shadow root is missing")
  return editor.shadowRoot
}

function rows(editor: JsonEditor): HTMLElement[] {
  return Array.from(shadow(editor).querySelectorAll<HTMLElement>(".data-row"))
}

function row(editor: JsonEditor, pointer: string): HTMLElement | undefined {
  return rows(editor).find((element) => element.dataset.pointer === pointer)
}

function click(element: Element): void {
  element.dispatchEvent(new MouseEvent("click", { bubbles: true, composed: true }))
}

function press(input: HTMLInputElement | HTMLTextAreaElement, key: string): void {
  input.dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true, composed: true }))
}

function keydown(element: Element, key: string, options: KeyboardEventInit = {}): void {
  element.dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true, composed: true, ...options }))
}

afterEach(() => {
  document.body.replaceChildren()
})

describe("<andypf-json-editor>", () => {
  it("renders lazily and expands on demand", () => {
    const editor = mount({ a: { b: 1 }, c: 2 })

    expect(rows(editor).map((element) => element.dataset.pointer)).toEqual(["", "/a", "/c"])
    expect(row(editor, "/a/b")).toBeUndefined()

    editor.expandTo("/a/b")

    expect(row(editor, "/a/b")).toBeDefined()
    expect(editor.getValue("/a/b")).toBe(1)
  })

  it("materializes nested containers when expanded is true", () => {
    const editor = mount({ a: { b: { c: 1 } } })
    editor.expanded = true

    expect(rows(editor).map((element) => element.dataset.pointer)).toEqual(["", "/a", "/a/b", "/a/b/c"])
  })

  it("renders large arrays in chunks", () => {
    const editor = mount([0, 1, 2, 3, 4])
    editor.arrayChunkSize = 2
    editor.expanded = true

    expect(rows(editor).map((element) => element.dataset.pointer)).toEqual(["", "/0", "/1"])

    const loadMore = shadow(editor).querySelector<HTMLElement>(".load-more-button")
    if (!loadMore) throw new Error("Load-more button is missing")
    click(loadMore)

    expect(rows(editor).map((element) => element.dataset.pointer)).toEqual(["", "/0", "/1", "/2", "/3"])
  })

  it("renders content passed as text content", () => {
    const editor = document.createElement("andypf-json-editor") as unknown as JsonEditor
    editor.textContent = '{"hello":"world"}'
    document.body.appendChild(editor)

    expect(editor.getData()).toEqual({ hello: "world" })
    expect(row(editor, "/hello")).toBeDefined()
  })

  it("edits a value inline and supports undo", () => {
    const editor = mount({ a: 1 })
    editor.expanded = true

    const changes: JsonChangeDetail[] = []
    editor.addEventListener("json-change", (event) => {
      changes.push((event as CustomEvent<JsonChangeDetail>).detail)
    })

    const value = row(editor, "/a")?.querySelector<HTMLElement>('[data-role="value"]')
    if (!value) throw new Error("Value element is missing")
    click(value)

    const input = shadow(editor).querySelector<HTMLInputElement>(".value-input")
    if (!input) throw new Error("Value input is missing")
    input.value = "42"
    press(input, "Enter")

    expect(editor.getData()).toEqual({ a: 42 })
    expect(changes).toHaveLength(1)
    expect(changes[0]).toMatchObject({ operation: "update", pointer: "/a", value: 42, previous: 1 })

    editor.undo()
    expect(editor.getData()).toEqual({ a: 1 })
    expect(shadow(editor).activeElement?.getAttribute("data-pointer")).toBe("/a")
  })

  it("edits multiline strings without losing line breaks", () => {
    const editor = mount({ a: "line1\nline2" })
    editor.expanded = true

    const value = row(editor, "/a")?.querySelector<HTMLElement>('[data-role="value"]')
    if (!value) throw new Error("Value element is missing")
    click(value)

    const input = shadow(editor).querySelector<HTMLTextAreaElement>(".value-input")
    if (!input) throw new Error("Value editor is missing")
    expect(input.tagName).toBe("TEXTAREA")
    expect(input.value).toBe("line1\nline2")

    input.value = "x\ny"
    press(input, "Enter")

    expect(editor.getData()).toEqual({ a: "x\ny" })
  })

  it("rejects invalid numbers without committing", () => {
    const editor = mount({ a: 1 })
    editor.expanded = true

    const value = row(editor, "/a")?.querySelector<HTMLElement>('[data-role="value"]')
    if (!value) throw new Error("Value element is missing")
    click(value)

    const input = shadow(editor).querySelector<HTMLInputElement>(".value-input")
    if (!input) throw new Error("Value input is missing")
    input.value = "not-a-number"
    press(input, "Enter")

    expect(editor.getData()).toEqual({ a: 1 })
    expect(input.classList.contains("invalid")).toBe(true)
    expect(shadow(editor).querySelector(".edit-error")?.textContent).toContain("number")
  })

  it("adds an object property, renames the key and undoes both operations", () => {
    const editor = mount({ a: 1 })
    editor.expanded = true

    const addButton = row(editor, "")?.querySelector<HTMLElement>('[data-action="add"]')
    if (!addButton) throw new Error("Add button is missing")
    click(addButton)

    const keyInput = shadow(editor).querySelector<HTMLInputElement>(".key-input")
    if (!keyInput) throw new Error("Key input is missing")
    keyInput.value = "b"
    press(keyInput, "Enter")

    expect(editor.getData()).toEqual({ a: 1, b: "" })

    editor.undo()
    expect(editor.getData()).toEqual({ a: 1, newKey: "" })
    editor.undo()
    expect(editor.getData()).toEqual({ a: 1 })
  })

  it("changes the type through the row menu", () => {
    const editor = mount({ a: "42" })
    editor.expanded = true

    const typeBadge = row(editor, "/a")?.querySelector<HTMLElement>('[data-role="type"]')
    if (!typeBadge) throw new Error("Type badge is missing")
    click(typeBadge)

    const numberButton = shadow(editor).querySelector<HTMLButtonElement>('.row-menu-type[data-type="number"]')
    if (!numberButton) throw new Error("Type menu is missing")
    click(numberButton)

    expect(editor.getData()).toEqual({ a: 42 })
  })

  it("does not edit in read-only mode", () => {
    const editor = mount({ a: 1 })
    editor.expanded = true
    editor.readonly = true

    const value = row(editor, "/a")?.querySelector<HTMLElement>('[data-role="value"]')
    if (!value) throw new Error("Value element is missing")
    click(value)

    expect(shadow(editor).querySelector(".value-input")).toBeNull()
    expect(shadow(editor).querySelector(".container")?.classList.contains("readonly")).toBe(true)

    editor.readonly = false
    click(value)
    expect(shadow(editor).querySelector(".value-input")).not.toBeNull()
  })

  it("reflects options as attributes and classes", () => {
    const editor = mount({ a: 1 })

    editor.setAttribute("show-size", "false")
    expect(shadow(editor).querySelector(".container")?.classList.contains("show-size")).toBe(false)

    editor.setAttribute("expand-icon-type", "square")
    expect(shadow(editor).querySelector(".container")?.classList.contains("expand-icon-square")).toBe(true)

    editor.setAttribute("show-toolbar", "")
    expect(shadow(editor).querySelector(".toolbar")).not.toBeNull()

    editor.removeAttribute("show-toolbar")
    expect(shadow(editor).querySelector(".toolbar")).toBeNull()

    editor.showIndentGuides = false
    expect(shadow(editor).querySelector(".container")?.classList.contains("hide-indent-guides")).toBe(true)
    editor.showIndentGuides = true
    expect(shadow(editor).querySelector(".container")?.classList.contains("hide-indent-guides")).toBe(false)
  })

  it("accepts a custom theme as a JSON attribute", () => {
    const editor = mount({ a: 1 })
    editor.setAttribute(
      "theme",
      JSON.stringify({
        base00: "#101010",
        base01: "#202020",
        base02: "#303030",
        base03: "#404040",
        base04: "#505050",
        base05: "#606060",
        base06: "#707070",
        base07: "#808080",
        base08: "#901010",
        base09: "#a02020",
        base0A: "#b03030",
        base0B: "#c04040",
        base0C: "#d05050",
        base0D: "#e06060",
        base0E: "#f07070",
        base0F: "#108080",
      })
    )

    expect(typeof editor.theme).toBe("object")
  })

  it("emits selection events", () => {
    const editor = mount({ a: 1 })
    editor.expanded = true

    const selections: JsonSelectionDetail[] = []
    editor.addEventListener("json-selection", (event) => {
      selections.push((event as CustomEvent<JsonSelectionDetail>).detail)
    })

    const key = row(editor, "/a")?.querySelector<HTMLElement>('[data-role="key"]')
    if (!key) throw new Error("Key element is missing")
    click(key)

    expect(selections.at(-1)).toMatchObject({ pointer: "/a", value: 1 })
  })

  it("searches the model and expands matching branches", () => {
    const editor = mount({ a: { needle: "x" }, b: { c: "needle" } })
    editor.expanded = false

    editor.search("needle")

    expect(row(editor, "/a/needle")).toBeDefined()
    expect(row(editor, "/b/c")).toBeDefined()
    expect(shadow(editor).querySelectorAll(".match").length).toBeGreaterThanOrEqual(2)

    editor.clearSearch()
    expect(shadow(editor).querySelectorAll(".match")).toHaveLength(0)
  })

  it("escapes renamed keys in JSON Pointers", () => {
    const editor = mount({ a: 1 })
    editor.expanded = true

    editor.renameKey("/a", "a/b")
    expect(editor.getValue("/a~1b")).toBe(1)

    editor.setValue("/a~1b", 2)
    expect(editor.getData()).toEqual({ "a/b": 2 })
  })

  it("keeps empty containers collapsed when expandEmpty is false", () => {
    const editor = mount({ empty: {} })
    editor.expanded = true

    expect(row(editor, "/empty")?.classList.contains("expanded")).toBe(true)

    editor.expandEmpty = false
    expect(row(editor, "/empty")?.classList.contains("expanded")).toBe(false)
  })

  it("preserves manual expansion across data changes when enabled", () => {
    const editor = mount({ a: { b: 1 } })
    editor.expandTo("/a/b")
    expect(row(editor, "/a/b")).toBeDefined()

    editor.preserveExpanded = true
    editor.data = { a: { b: 2 } }
    expect(row(editor, "/a/b")).toBeDefined()
    expect(editor.getValue("/a/b")).toBe(2)

    editor.preserveExpanded = false
    editor.data = { a: { b: 3 } }
    expect(row(editor, "/a/b")).toBeUndefined()
  })

  it("wires toolbar undo and reset", () => {
    const editor = mount({ a: 1 })
    editor.expanded = true
    editor.setAttribute("show-toolbar", "")

    const undoButton = shadow(editor).querySelector<HTMLButtonElement>('[data-toolbar="undo"]')
    const resetButton = shadow(editor).querySelector<HTMLButtonElement>('[data-toolbar="reset"]')
    if (!undoButton || !resetButton) throw new Error("Toolbar buttons are missing")
    expect(undoButton.disabled).toBe(true)

    editor.setValue("/a", 2)
    expect(undoButton.disabled).toBe(false)

    click(undoButton)
    expect(editor.getData()).toEqual({ a: 1 })

    editor.setValue("/a", 5)
    click(resetButton)
    expect(editor.getData()).toEqual({ a: 1 })
  })

  it("copies values with and without the key", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText },
      configurable: true,
    })

    try {
      const editor = mount({ a: 1 })
      editor.expanded = true

      const copyButton = row(editor, "/a")?.querySelector<HTMLElement>('[data-action="copy"]')
      if (!copyButton) throw new Error("Copy button is missing")

      click(copyButton)
      await vi.waitFor(() => expect(writeText).toHaveBeenLastCalledWith("1"))

      editor.copyWithKey = true
      click(copyButton)
      await vi.waitFor(() => expect(writeText).toHaveBeenLastCalledWith('"a": 1'))
    } finally {
      Reflect.deleteProperty(navigator, "clipboard")
    }
  })

  it("does not reset history when the same data is assigned again", () => {
    const editor = mount({ a: 1 })
    editor.expanded = true

    editor.setValue("/a", 2)
    editor.setData({ a: 2 })
    editor.undo()

    expect(editor.getData()).toEqual({ a: 1 })
  })

  it("can edit a literal root null value and clears on null data", () => {
    const editor = mount()
    editor.data = "null"

    const root = row(editor, "")
    if (!root) throw new Error("Root row is missing")
    expect(editor.getData()).toBeNull()
    expect(root.querySelector('[data-role="value"]')?.textContent).toBe("null")

    const menuButton = root.querySelector<HTMLElement>('[data-action="menu"]')
    if (!menuButton) throw new Error("Menu button is missing")
    click(menuButton)
    const stringButton = shadow(editor).querySelector<HTMLButtonElement>('.row-menu-type[data-type="string"]')
    if (!stringButton) throw new Error("Type menu is missing")
    click(stringButton)
    expect(editor.getData()).toBe("null")

    editor.data = null
    expect(rows(editor)).toHaveLength(0)
  })

  it("navigates, deletes and undoes with the keyboard", () => {
    const editor = mount({ a: { b: 1 }, c: 2 })
    editor.expanded = true

    const root = row(editor, "")
    if (!root) throw new Error("Root row is missing")
    root.focus()

    keydown(root, "ArrowDown")
    expect(shadow(editor).querySelector(".selected")?.getAttribute("data-pointer")).toBe("/a")

    const selected = shadow(editor).querySelector<HTMLElement>(".selected")
    if (!selected) throw new Error("Selection is missing")
    keydown(selected, "ArrowRight")
    expect(shadow(editor).querySelector(".selected")?.getAttribute("data-pointer")).toBe("/a/b")

    keydown(shadow(editor).querySelector(".selected") as Element, "Delete")
    expect(editor.getData()).toEqual({ a: {}, c: 2 })

    const parent = shadow(editor).querySelector<HTMLElement>(".selected")
    if (!parent) throw new Error("Parent selection is missing")
    expect(shadow(editor).activeElement).toBe(parent)
    keydown(parent, "z", { ctrlKey: true })
    expect(editor.getData()).toEqual({ a: { b: 1 }, c: 2 })
    expect(shadow(editor).activeElement?.getAttribute("data-pointer")).toBe("/a")
  })

  it("keeps URL link controls available when showLink is toggled", () => {
    const editor = mount({ url: "https://example.com" })
    editor.expanded = true

    expect(row(editor, "/url")?.querySelector(".link-icon-wrapper")).not.toBeNull()
    expect(shadow(editor).querySelector(".container")?.classList.contains("show-link")).toBe(true)

    editor.showLink = false
    expect(shadow(editor).querySelector(".container")?.classList.contains("show-link")).toBe(false)
    expect(row(editor, "/url")?.querySelector(".link-icon-wrapper")).not.toBeNull()
  })

  it("emits json-input drafts without committing them", () => {
    const editor = mount({ a: "x" })
    editor.expanded = true
    const inputs: JsonInputDetail[] = []
    editor.addEventListener("json-input", (event) => {
      inputs.push((event as CustomEvent<JsonInputDetail>).detail)
    })

    const value = row(editor, "/a")?.querySelector<HTMLElement>('[data-role="value"]')
    if (!value) throw new Error("Value element is missing")
    click(value)
    const input = shadow(editor).querySelector<HTMLTextAreaElement>(".value-input")
    if (!input) throw new Error("Value input is missing")

    input.value = "draft"
    input.dispatchEvent(new Event("input", { bubbles: true }))

    expect(inputs.at(-1)).toMatchObject({ pointer: "/a", raw: "draft", value: "draft", valid: true })
    expect(editor.getData()).toEqual({ a: "x" })
    expect(editor.isDirty).toBe(false)
  })

  it("reports invalid json-input drafts", () => {
    const editor = mount({ a: 1 })
    editor.expanded = true
    const inputs: JsonInputDetail[] = []
    editor.addEventListener("json-input", (event) => {
      inputs.push((event as CustomEvent<JsonInputDetail>).detail)
    })

    const value = row(editor, "/a")?.querySelector<HTMLElement>('[data-role="value"]')
    if (!value) throw new Error("Value element is missing")
    click(value)
    const input = shadow(editor).querySelector<HTMLInputElement>(".value-input")
    if (!input) throw new Error("Value input is missing")

    input.value = "not-a-number"
    input.dispatchEvent(new Event("input", { bubbles: true }))

    expect(inputs.at(-1)).toMatchObject({ pointer: "/a", raw: "not-a-number", valid: false })
    expect(inputs.at(-1)?.value).toBeUndefined()
    expect(editor.getData()).toEqual({ a: 1 })
  })

  it("tracks dirty state through edits, undo, redo and markClean", () => {
    const editor = mount({ a: 1 })
    editor.expanded = true
    const dirtyEvents: boolean[] = []
    editor.addEventListener("json-dirty", (event) => {
      dirtyEvents.push((event as CustomEvent<JsonDirtyDetail>).detail.dirty)
    })

    expect(editor.isDirty).toBe(false)
    editor.setValue("/a", 2)
    expect(editor.isDirty).toBe(true)

    editor.undo()
    expect(editor.isDirty).toBe(false)
    editor.redo()
    expect(editor.isDirty).toBe(true)

    editor.markClean()
    expect(editor.isDirty).toBe(false)

    editor.setValue("/a", 3)
    editor.undo()
    expect(editor.isDirty).toBe(false)

    editor.markClean()
    editor.undo()
    editor.setValue("/a", 4)
    expect(editor.isDirty).toBe(true)
    editor.undo()
    expect(editor.isDirty).toBe(true)

    expect(dirtyEvents).toEqual([true, false, true, false, true, false, true])
  })

  it("formats JSON text and supports browser downloads", async () => {
    const editor = mount({ a: 1, list: [2, 3] })
    expect(editor.getDataAsText(2)).toBe(JSON.stringify({ a: 1, list: [2, 3] }, null, 2))
    expect(editor.getDataAsText(0)).toBe('{"a":1,"list":[2,3]}')

    const createObjectURL = vi.fn((_blob: Blob) => "blob:test")
    const revokeObjectURL = vi.fn()
    Object.defineProperty(URL, "createObjectURL", { value: createObjectURL, configurable: true })
    Object.defineProperty(URL, "revokeObjectURL", { value: revokeObjectURL, configurable: true })
    const clickSpy = vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(() => undefined)

    try {
      editor.download("test.json")
      expect(createObjectURL).toHaveBeenCalledTimes(1)
      const blob = createObjectURL.mock.calls[0]?.[0]
      if (!blob) throw new Error("Download did not create a blob")
      expect(await blob.text()).toContain('"a": 1')
      expect(clickSpy).toHaveBeenCalledTimes(1)
    } finally {
      clickSpy.mockRestore()
      Reflect.deleteProperty(URL, "createObjectURL")
      Reflect.deleteProperty(URL, "revokeObjectURL")
    }
  })

  it("takes a snapshot of data instead of sharing caller objects", () => {
    const source = { a: 1, nested: { b: 2 } }
    const editor = mount(source)
    source.nested.b = 99
    expect(editor.getData()).toEqual({ a: 1, nested: { b: 2 } })

    const inserted = { x: 1 }
    editor.insert("/c", inserted)
    inserted.x = 99
    expect(editor.getValue("/c")).toEqual({ x: 1 })

    const replaced = { y: 1 }
    editor.setValue("/a", replaced)
    replaced.y = 99
    expect(editor.getValue("/a")).toEqual({ y: 1 })
  })

  it("navigates to the last match when going backwards from no selection", () => {
    const editor = mount({ a: "needle", b: "needle", c: "needle" })
    editor.expanded = true
    editor.showToolbar = true
    editor.search("needle")

    const matches = [...shadow(editor).querySelectorAll(".match")]
    expect(matches).toHaveLength(3)

    const previous = shadow(editor).querySelector<HTMLElement>(".search-nav.prev")
    if (!previous) throw new Error("Previous match button is missing")
    click(previous)

    expect(shadow(editor).querySelector(".match.current-match")).toBe(matches.at(-1))
  })

  it("collapses all descendants on shift-click", () => {
    const editor = mount({ a: { b: { c: 1 } } })
    editor.expanded = true

    const toggle = row(editor, "")?.querySelector<HTMLElement>('[data-action="toggle"]')
    if (!toggle) throw new Error("Root toggle is missing")
    toggle.dispatchEvent(new MouseEvent("click", { bubbles: true, shiftKey: true }))

    expect(row(editor, "")?.classList.contains("expanded")).toBe(false)
    expect(row(editor, "/a")?.classList.contains("expanded")).toBe(false)
    expect(row(editor, "/a/b")?.classList.contains("expanded")).toBe(false)
  })

  it("returns focus to the row when cancelling an edit", () => {
    const editor = mount({ a: "x" })
    editor.expanded = true

    const value = row(editor, "/a")?.querySelector<HTMLElement>('[data-role="value"]')
    if (!value) throw new Error("Value element is missing")
    click(value)
    const input = shadow(editor).querySelector<HTMLTextAreaElement>(".value-input")
    if (!input) throw new Error("Value input is missing")
    press(input, "Escape")

    expect(editor.getData()).toEqual({ a: "x" })
    expect(shadow(editor).activeElement?.getAttribute("data-pointer")).toBe("/a")
  })

  it("syncs programmatic search terms into the toolbar", () => {
    const editor = mount({ a: "needle" })
    editor.expanded = true
    editor.showToolbar = true
    editor.search("needle")

    const input = shadow(editor).querySelector<HTMLInputElement>(".search-input")
    expect(input?.value).toBe("needle")
  })

  it("does not create history entries for no-op set or rename calls", () => {
    const editor = mount({ a: 1 })
    editor.expanded = true
    editor.showToolbar = true
    const undo = shadow(editor).querySelector<HTMLButtonElement>('[data-toolbar="undo"]')
    if (!undo) throw new Error("Undo button is missing")

    editor.setValue("/a", 1)
    editor.renameKey("/a", "a")

    expect(editor.isDirty).toBe(false)
    expect(undo.disabled).toBe(true)
  })

  it("does not toggle a boolean on the first selecting click", () => {
    const editor = mount({ flag: true })
    editor.expanded = true

    const value = row(editor, "/flag")?.querySelector<HTMLElement>('[data-role="value"]')
    if (!value) throw new Error("Value element is missing")
    click(value)
    expect(editor.getData()).toEqual({ flag: true })

    click(value)
    expect(editor.getData()).toEqual({ flag: false })
  })

  it("refreshes search matches after a value edit", () => {
    const editor = mount({ a: "needle", b: "needle" })
    editor.expanded = true
    editor.showToolbar = true
    editor.search("needle")
    expect(shadow(editor).querySelectorAll(".match")).toHaveLength(2)

    const value = row(editor, "/a")?.querySelector<HTMLElement>('[data-role="value"]')
    if (!value) throw new Error("Value element is missing")
    click(value)
    const input = shadow(editor).querySelector<HTMLTextAreaElement>(".value-input")
    if (!input) throw new Error("Value input is missing")
    input.value = "other"
    press(input, "Enter")

    expect(shadow(editor).querySelectorAll(".match")).toHaveLength(1)
    expect(shadow(editor).querySelector(".search-count")?.textContent).toBe("1 match")
  })

  it("wires toolbar controls to options and data", () => {
    const editor = mount({ a: { b: 1 } })
    editor.showToolbar = true
    editor.expanded = 1

    const button = (toolbar: string): HTMLButtonElement => {
      const element = shadow(editor).querySelector<HTMLButtonElement>(`[data-toolbar="${toolbar}"]`)
      if (!element) throw new Error(`Toolbar button ${toolbar} is missing`)
      return element
    }

    click(button("expand"))
    expect(editor.expanded).toBe(2)
    click(button("collapse"))
    expect(editor.expanded).toBe(1)

    click(button("indent"))
    expect(editor.indent).toBe(3)
    click(button("outdent"))
    expect(editor.indent).toBe(2)

    click(button("details"))
    expect(editor.showDataTypes).toBe(false)
    expect(editor.showSize).toBe(false)

    editor.setValue("/a/b", 2)
    expect(editor.isDirty).toBe(true)
    click(button("reset"))
    expect(editor.getData()).toEqual({ a: { b: 1 } })
    expect(editor.isDirty).toBe(false)
  })

  it("warns instead of throwing for invalid public pointers", () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => undefined)
    const editor = mount({ a: 1 })

    expect(() => editor.expandTo("a")).not.toThrow()
    expect(() => editor.select("a")).not.toThrow()
    expect(() => editor.beginEdit("a")).not.toThrow()
    expect(warn).toHaveBeenCalled()
  })

  it("toggles a boolean at most once on a double-click", () => {
    const editor = mount({ flag: true })
    editor.expanded = true
    const value = row(editor, "/flag")?.querySelector<HTMLElement>('[data-role="value"]')
    if (!value) throw new Error("Value element is missing")

    click(value)
    click(value)
    value.dispatchEvent(new MouseEvent("dblclick", { bubbles: true }))

    expect(editor.getData()).toEqual({ flag: false })
  })

  it("duplicates object and array nodes from the row menu", () => {
    const editor = mount({ a: { b: 1 }, list: [1, 2] })
    editor.expanded = true

    const duplicate = (pointer: string): void => {
      const menuButton = row(editor, pointer)?.querySelector<HTMLElement>('[data-action="menu"]')
      if (!menuButton) throw new Error(`Menu button for ${pointer} is missing`)
      click(menuButton)
      const item = [...shadow(editor).querySelectorAll<HTMLElement>(".row-menu-item")].find(
        (element) => element.textContent === "Duplicate"
      )
      if (!item) throw new Error("Duplicate action is missing")
      click(item)
    }

    duplicate("/a")
    expect(editor.getData()).toEqual({ a: { b: 1 }, list: [1, 2], aCopy: { b: 1 } })

    duplicate("/list/0")
    expect(editor.getData()).toEqual({ a: { b: 1 }, list: [1, 1, 2], aCopy: { b: 1 } })
  })

  it("changes types through the row menu", () => {
    const editor = mount({ a: "42" })
    editor.expanded = true

    const chooseType = (type: string): void => {
      const menuButton = row(editor, "/a")?.querySelector<HTMLElement>('[data-action="menu"]')
      if (!menuButton) throw new Error("Menu button is missing")
      click(menuButton)
      const typeButton = shadow(editor).querySelector<HTMLElement>(`.row-menu-type[data-type="${type}"]`)
      if (!typeButton) throw new Error(`Type ${type} is missing`)
      click(typeButton)
    }

    chooseType("number")
    expect(editor.getData()).toEqual({ a: 42 })
    chooseType("boolean")
    expect(editor.getData()).toEqual({ a: true })
    chooseType("null")
    expect(editor.getData()).toEqual({ a: null })
    chooseType("object")
    expect(editor.getData()).toEqual({ a: {} })
    chooseType("array")
    expect(editor.getData()).toEqual({ a: [] })
    chooseType("string")
    expect(editor.getData()).toEqual({ a: "" })
  })

  it("warns and keeps the previous data for invalid values", () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => undefined)
    const editor = mount({ a: 1 })

    editor.setData({ a: Number.NaN })

    expect(editor.getData()).toEqual({ a: 1 })
    expect(warn).toHaveBeenCalled()
  })

  it("does not commit while an IME composition is active", () => {
    const editor = mount({ a: "x" })
    editor.expanded = true
    const value = row(editor, "/a")?.querySelector<HTMLElement>('[data-role="value"]')
    if (!value) throw new Error("Value element is missing")
    click(value)
    const input = shadow(editor).querySelector<HTMLTextAreaElement>(".value-input")
    if (!input) throw new Error("Value input is missing")

    input.value = "composition"
    const event = new KeyboardEvent("keydown", { key: "Enter", bubbles: true })
    Object.defineProperty(event, "isComposing", { value: true })
    input.dispatchEvent(event)

    expect(input.isConnected).toBe(true)
    expect(editor.getData()).toEqual({ a: "x" })
  })

  it("collapses one level from expanded=true using the real tree depth", () => {
    const editor = mount({ a: { b: { c: 1 } } })
    editor.showToolbar = true
    editor.expanded = true
    const collapse = shadow(editor).querySelector<HTMLButtonElement>('[data-toolbar="collapse"]')
    if (!collapse) throw new Error("Collapse button is missing")

    click(collapse)

    expect(editor.expanded).toBe(2)
    expect(row(editor, "/a/b")?.classList.contains("expanded")).toBe(false)
    expect(row(editor, "/a/b/c")).toBeUndefined()
  })

  it("does not toggle the next boolean when tabbing out of an edit", () => {
    const editor = mount({ a: "x", flag: true })
    editor.expanded = true
    const value = row(editor, "/a")?.querySelector<HTMLElement>('[data-role="value"]')
    if (!value) throw new Error("Value element is missing")
    click(value)
    const input = shadow(editor).querySelector<HTMLTextAreaElement>(".value-input")
    if (!input) throw new Error("Value input is missing")
    input.value = "y"
    press(input, "Tab")

    expect(editor.getData()).toEqual({ a: "y", flag: true })
    expect(shadow(editor).querySelector(".selected")?.getAttribute("data-pointer")).toBe("/flag")
  })

  it("does not open the type menu in read-only mode", () => {
    const editor = mount({ a: "42" })
    editor.expanded = true
    editor.readonly = true

    const typeBadge = row(editor, "/a")?.querySelector<HTMLElement>('[data-role="type"]')
    if (!typeBadge) throw new Error("Type badge is missing")
    click(typeBadge)

    expect(shadow(editor).querySelector(".row-menu")).toBeNull()
    expect(editor.getData()).toEqual({ a: "42" })
  })

  it("disables history and reset controls in read-only mode", () => {
    const editor = mount({ a: 1 })
    editor.expanded = true
    editor.showToolbar = true
    editor.setValue("/a", 2)

    const undo = shadow(editor).querySelector<HTMLButtonElement>('[data-toolbar="undo"]')
    const reset = shadow(editor).querySelector<HTMLButtonElement>('[data-toolbar="reset"]')
    if (!undo || !reset) throw new Error("Toolbar controls are missing")
    expect(undo.disabled).toBe(false)
    expect(reset.disabled).toBe(false)

    editor.readonly = true
    expect(undo.disabled).toBe(true)
    expect(reset.disabled).toBe(true)

    editor.readonly = false
    expect(undo.disabled).toBe(false)
    expect(reset.disabled).toBe(false)
  })

  it("updates URL link controls when a value changes type or URL status", () => {
    const editor = mount({ a: "https://example.com" })
    editor.expanded = true
    expect(row(editor, "/a")?.querySelector(".link-icon-wrapper")).not.toBeNull()

    const value = row(editor, "/a")?.querySelector<HTMLElement>('[data-role="value"]')
    if (!value) throw new Error("Value element is missing")
    click(value)
    const input = shadow(editor).querySelector<HTMLTextAreaElement>(".value-input")
    if (!input) throw new Error("Value input is missing")
    input.value = "not a url"
    press(input, "Enter")

    expect(row(editor, "/a")?.querySelector(".link-icon-wrapper")).toBeNull()

    editor.setValue("/a", "https://example.com")
    expect(row(editor, "/a")?.querySelector(".link-icon-wrapper")).not.toBeNull()
  })

  it("removes the type badge when a value becomes null through setValue", () => {
    const editor = mount({ a: 1 })
    editor.expanded = true
    expect(row(editor, "/a")?.querySelector('[data-role="type"]')).not.toBeNull()

    editor.setValue("/a", null)

    expect(row(editor, "/a")?.querySelector('[data-role="type"]')).toBeNull()
  })

  it("syncs an active search when the toolbar is enabled later", () => {
    const editor = mount({ a: "needle" })
    editor.expanded = true
    editor.search("needle")
    editor.showToolbar = true

    const input = shadow(editor).querySelector<HTMLInputElement>(".search-input")
    expect(input?.value).toBe("needle")
    expect(shadow(editor).querySelector(".search-count")?.textContent).toBe("1 match")
  })

  it("warns and keeps data for non-cloneable proxy values", () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => undefined)
    const editor = mount({ a: 1 })
    const proxy = new Proxy({ b: 2 }, {})

    editor.setData(proxy)
    expect(editor.getData()).toEqual({ a: 1 })

    editor.setValue("/a", proxy)
    expect(editor.getData()).toEqual({ a: 1 })
    expect(warn).toHaveBeenCalled()
  })

  it("does not move to the next value when Tab validation fails", () => {
    const editor = mount({ a: 1, b: 2 })
    editor.expanded = true
    const value = row(editor, "/a")?.querySelector<HTMLElement>('[data-role="value"]')
    if (!value) throw new Error("Value element is missing")
    click(value)
    const input = shadow(editor).querySelector<HTMLInputElement>(".value-input")
    if (!input) throw new Error("Value input is missing")
    input.value = "not-a-number"
    press(input, "Tab")

    expect(editor.getData()).toEqual({ a: 1, b: 2 })
    expect(shadow(editor).querySelector(".value-input")).toBe(input)
    expect(shadow(editor).querySelector(".selected")?.getAttribute("data-pointer")).toBe("/a")
  })

  it("supports the JSON Pointer API", () => {
    const editor = mount({ list: [1, 2] })
    editor.expanded = true

    editor.setValue("/list/0", 10)
    expect(editor.getData()).toEqual({ list: [10, 2] })

    editor.insert("/list/1", 20)
    expect(editor.getData()).toEqual({ list: [10, 20, 2] })

    editor.removeValue("/list/1")
    expect(editor.getData()).toEqual({ list: [10, 2] })

    editor.renameKey("/list", "items")
    expect(editor.getData()).toEqual({ items: [10, 2] })

    expect(editor.getValue("/items/1")).toBe(2)
  })
})

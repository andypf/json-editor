import { afterEach, describe, expect, it, vi } from "vitest"
import { JsonEditor } from "../src/index"
import type { JsonChangeDetail, JsonSelectionDetail } from "../src/types"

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

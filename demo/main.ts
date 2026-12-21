import { availableThemes, JsonEditor, type JsonValue } from "../src/index"

const sample: JsonValue = {
  name: "json-editor",
  version: "1.0.0",
  fast: true,
  stars: 113,
  tags: ["json", "editor", "web-component"],
  maintainer: {
    name: "Andreas",
    website: "https://github.com/andypf",
  },
  settings: {
    theme: "default-light",
    features: {
      undo: true,
      search: true,
      schema: null,
    },
  },
  emptyObject: {},
  emptyArray: [],
  ratio: 0.75,
}

const editor = document.querySelector<JsonEditor>("#editor")!
if (!editor) throw new Error("Editor element is missing")

editor.data = sample
editor.showToolbar = true
editor.expanded = 2

const params = new URLSearchParams(window.location.search)
const initialTheme = params.get("theme") ?? "default-light"
editor.theme = initialTheme

const themeSelect = document.querySelector<HTMLSelectElement>("#theme")
if (themeSelect) {
  for (const theme of availableThemes) {
    const option = document.createElement("option")
    option.value = theme
    option.textContent = theme
    themeSelect.appendChild(option)
  }
  themeSelect.value = initialTheme
  themeSelect.addEventListener("change", () => {
    editor.theme = themeSelect.value
  })
}

const readonlyToggle = document.querySelector<HTMLInputElement>("#readonly")
if (readonlyToggle && params.get("readonly") === "1") {
  readonlyToggle.checked = true
  editor.readonly = true
}
readonlyToggle?.addEventListener("change", () => {
  editor.readonly = readonlyToggle.checked
})

const toolbarToggle = document.querySelector<HTMLInputElement>("#toolbar")
toolbarToggle?.addEventListener("change", () => {
  editor.showToolbar = toolbarToggle.checked
})

const resetButton = document.querySelector<HTMLButtonElement>("#reset")
resetButton?.addEventListener("click", () => {
  editor.data = sample
})

const output = document.querySelector<HTMLElement>("#output")
const selection = document.querySelector<HTMLElement>("#selection")

function renderOutput(): void {
  if (output) output.textContent = JSON.stringify(editor.getData(), null, 2)
}
renderOutput()

editor.addEventListener("json-change", (event) => {
  const detail = (event as CustomEvent).detail as { operation: string; pointer: string }
  if (selection) selection.textContent = `last change: ${detail.operation} ${detail.pointer || "/"}`
  renderOutput()
})

editor.addEventListener("json-selection", (event) => {
  const detail = (event as CustomEvent).detail as { pointer: string | null }
  if (selection) selection.textContent = `selected: ${detail.pointer ?? "none"}`
})

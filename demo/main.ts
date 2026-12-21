import { availableThemes, JsonEditor, type ExpandIconType, type JsonEditorOptions, type JsonValue } from "../src/index"

const DEFAULT_OPTIONS: JsonEditorOptions = {
  indent: 2,
  expanded: 2,
  theme: "default-light",
  showDataTypes: true,
  showToolbar: true,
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

const SAMPLE: JsonValue = {
  name: "json-editor",
  version: "1.1.3",
  description: "A fast, embeddable JSON editor built as a Web Component.",
  active: true,
  stars: 113,
  license: null,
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
      indentGuides: true,
    },
    limits: {
      maxDepth: 8,
      maxItems: 1000,
    },
  },
  multiline: "First line\nSecond line\nThird line",
  longText:
    "A long string shows how the inline editor wraps instead of overflowing the tree. " +
    "Edit it, press Shift+Enter for a line break, and use Tab to commit and move on.",
  emptyObject: {},
  emptyArray: [],
  ratio: 0.75,
}

type BooleanOptionKey = {
  [K in keyof JsonEditorOptions]: JsonEditorOptions[K] extends boolean ? K : never
}[keyof JsonEditorOptions]

type NumberOptionKey = {
  [K in keyof JsonEditorOptions]: JsonEditorOptions[K] extends number ? K : never
}[keyof JsonEditorOptions]

function query<T extends Element>(selector: string): T {
  const element = document.querySelector<T>(selector)
  if (!element) throw new Error(`Missing element: ${selector}`)
  return element
}

const editor = query<JsonEditor>("#editor")
const themeSelect = query<HTMLSelectElement>("#theme")
const expandedSelect = query<HTMLSelectElement>("#expanded")
const optionsForm = query<HTMLFormElement>("#options-form")
const iconRadios = Array.from(document.querySelectorAll<HTMLInputElement>('input[name="expand-icon"]'))

const modeChip = query<HTMLElement>("#mode-chip")
const dirtyChip = query<HTMLElement>("#dirty-chip")
const dirtyLabel = query<HTMLElement>("#dirty-label")
const selectionStatus = query<HTMLElement>("#selection-status")
const changeStatus = query<HTMLElement>("#change-status")

const markSavedButton = query<HTMLButtonElement>("#mark-saved")
const downloadButton = query<HTMLButtonElement>("#download")
const resetDataButton = query<HTMLButtonElement>("#reset-data")
const resetOptionsButton = query<HTMLButtonElement>("#reset-options")
const jumpOutputButton = query<HTMLButtonElement>("#jump-output")
const outputCard = query<HTMLElement>("#output-card")
const optionsPanel = query<HTMLDetailsElement>(".options-panel")
const desktopOptions = window.matchMedia("(min-width: 1081px)")

function syncOptionsPanel(): void {
  if (desktopOptions.matches) optionsPanel.open = true
}

desktopOptions.addEventListener("change", syncOptionsPanel)
syncOptionsPanel()

const outputJson = query<HTMLElement>("#output-json")
const outputHtml = query<HTMLElement>("#output-html")
const source = query<HTMLTextAreaElement>("#source")
const sourceError = query<HTMLElement>("#source-error")
const copyOutputButton = query<HTMLButtonElement>("#copy-output")

const tabs = Array.from(document.querySelectorAll<HTMLButtonElement>(".tab"))
const tabList = query<HTMLElement>(".tabs")

const panels = new Map<string, HTMLElement>()
for (const tab of tabs) {
  const panelId = tab.getAttribute("aria-controls")
  if (!panelId) continue
  const panel = document.getElementById(panelId)
  if (panel) panels.set(tab.id, panel)
}

const params = new URLSearchParams(window.location.search)
const requestedTheme = params.get("theme")
const initialTheme = requestedTheme && availableThemes.includes(requestedTheme) ? requestedTheme : DEFAULT_OPTIONS.theme
const initialOptions: JsonEditorOptions = {
  ...DEFAULT_OPTIONS,
  theme: initialTheme,
  readonly: params.get("readonly") === "1",
}

let applyingOptions = false
let sourceTimer: number | undefined
let copyTimer: number | undefined

function setOption<K extends keyof JsonEditorOptions>(key: K, value: JsonEditorOptions[K]): void {
  ;(editor as unknown as Record<string, unknown>)[key] = value
  if (!applyingOptions) updateDerivedUI()
}

function applyOptions(options: JsonEditorOptions): void {
  applyingOptions = true
  for (const [key, value] of Object.entries(options)) {
    ;(editor as unknown as Record<string, unknown>)[key] = value
  }
  applyingOptions = false
  syncOptionsUI()
  updateDerivedUI()
}

function syncOptionsUI(): void {
  const options = editor.options

  themeSelect.value = typeof options.theme === "string" ? options.theme : ""
  expandedSelect.value =
    options.expanded === true ? "true" : options.expanded === false ? "false" : String(options.expanded)

  for (const input of document.querySelectorAll<HTMLInputElement>("input[data-number-option]")) {
    const key = input.dataset.numberOption as NumberOptionKey | undefined
    if (key) input.value = String(options[key])
  }

  for (const input of document.querySelectorAll<HTMLInputElement>("input[data-option]")) {
    const key = input.dataset.option as BooleanOptionKey | undefined
    if (key) input.checked = options[key]
  }

  for (const radio of iconRadios) {
    radio.checked = radio.value === options.expandIconType
  }

  updateDirty()
  updateMode()
}

function updateDerivedUI(): void {
  updateMode()
  updateDirty()
  renderHtml()
}

function updateDirty(): void {
  const dirty = editor.isDirty
  dirtyLabel.textContent = dirty ? "Unsaved changes" : "Saved"
  dirtyChip.classList.toggle("chip-dirty", dirty)
  dirtyChip.classList.toggle("chip-saved", !dirty)
  markSavedButton.disabled = !dirty
}

function updateMode(): void {
  const readonly = editor.readonly
  modeChip.textContent = readonly ? "Read only" : "Editable"
  modeChip.classList.toggle("readonly", readonly)
}

function escapeAttribute(value: string): string {
  return value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
}

function escapeContent(value: string): string {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
}

function attributeName(key: string): string {
  return key.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase()
}

function renderHtml(): void {
  const options = editor.options
  const attributes = Object.entries(options)
    .map(([key, value]) => {
      const serialized = typeof value === "object" && value !== null ? JSON.stringify(value) : String(value)
      return `  ${attributeName(key)}="${escapeAttribute(serialized)}"`
    })
    .join("\n")

  outputHtml.textContent = `<andypf-json-editor\n${attributes}\n>\n${escapeContent(
    editor.getDataAsText(2)
  )}\n</andypf-json-editor>`
}

function renderJson(): void {
  outputJson.textContent = editor.getDataAsText(2)
}

function syncSource(force = false): void {
  if (!force && (document.activeElement === source || sourceError.textContent !== "")) return
  source.value = editor.getDataAsText(2)
}

function renderOutputs(): void {
  renderJson()
  renderHtml()
  syncSource()
}

function normalizeSourceValue(value: unknown): JsonValue {
  if (value === null) return "null"
  if (typeof value === "string") return JSON.stringify(value)
  return value as JsonValue
}

function applySource(): void {
  if (sourceTimer !== undefined) {
    window.clearTimeout(sourceTimer)
    sourceTimer = undefined
  }

  const text = source.value.trim()
  if (!text) {
    sourceError.textContent = "JSON source is empty."
    return
  }

  let parsed: unknown
  try {
    parsed = JSON.parse(text)
  } catch (error) {
    sourceError.textContent = `Invalid JSON: ${(error as Error).message}`
    return
  }

  try {
    editor.data = normalizeSourceValue(parsed)
    editor.markClean()
    sourceError.textContent = ""
    renderJson()
    renderHtml()
    updateDirty()
    updateMode()
    selectionStatus.textContent = "Selected: none"
    changeStatus.textContent = "Last change: source loaded"
  } catch (error) {
    sourceError.textContent = `Cannot load JSON: ${(error as Error).message}`
  }
}

function activateTab(tab: HTMLButtonElement, focus = false): void {
  for (const item of tabs) {
    const selected = item === tab
    item.setAttribute("aria-selected", String(selected))
    item.tabIndex = selected ? 0 : -1
    const panel = panels.get(item.id)
    if (panel) panel.hidden = !selected
  }
  if (focus) tab.focus()
}

async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text)
      return true
    }
  } catch {
    // Fall through to the legacy path.
  }

  try {
    const area = document.createElement("textarea")
    area.value = text
    area.style.position = "fixed"
    area.style.opacity = "0"
    document.body.appendChild(area)
    area.select()
    const copied = typeof document.execCommand === "function" ? document.execCommand("copy") : false
    area.remove()
    return copied
  } catch {
    return false
  }
}

function resetData(): void {
  editor.data = SAMPLE
  editor.markClean()
  sourceError.textContent = ""
  syncSource(true)
  renderOutputs()
  updateDirty()
  updateMode()
  selectionStatus.textContent = "Selected: none"
  changeStatus.textContent = "Last change: data reset"
}

// Theme select
for (const theme of availableThemes) {
  const option = document.createElement("option")
  option.value = theme
  option.textContent = theme
  themeSelect.appendChild(option)
}

themeSelect.addEventListener("change", () => {
  setOption("theme", themeSelect.value)
})

// Expansion depth
expandedSelect.addEventListener("change", () => {
  const value = expandedSelect.value
  setOption("expanded", value === "true" ? true : value === "false" ? false : Number(value))
})

// Expand icon
for (const radio of iconRadios) {
  radio.addEventListener("change", () => {
    if (radio.checked) setOption("expandIconType", radio.value as ExpandIconType)
  })
}

// Boolean option switches
for (const input of document.querySelectorAll<HTMLInputElement>("input[data-option]")) {
  const key = input.dataset.option as BooleanOptionKey | undefined
  if (!key) continue
  input.addEventListener("change", () => setOption(key, input.checked))
}

// Numeric options
for (const input of document.querySelectorAll<HTMLInputElement>("input[data-number-option]")) {
  const key = input.dataset.numberOption as NumberOptionKey | undefined
  if (!key) continue
  input.addEventListener("input", () => {
    const value = Number(input.value)
    const minimum = Number(input.min || 0)
    if (!Number.isFinite(value) || value < minimum) return
    setOption(key, value)
  })
}

// Presets
const presets: Record<string, () => JsonEditorOptions> = {
  default: () => ({ ...DEFAULT_OPTIONS, theme: "default-light" }),
  review: () => ({
    ...editor.options,
    readonly: true,
    showToolbar: true,
    showCopy: true,
    showLink: true,
  }),
  compact: () => ({
    ...editor.options,
    expanded: 1,
    indent: 1,
    showToolbar: false,
    showDataTypes: false,
    showSize: false,
    showLineBreaks: false,
    showIndentGuides: false,
  }),
}

for (const button of document.querySelectorAll<HTMLButtonElement>("[data-preset]")) {
  button.addEventListener("click", () => {
    const preset = presets[button.dataset.preset ?? ""]
    if (preset) applyOptions(preset())
  })
}

// Options actions
resetOptionsButton.addEventListener("click", () => {
  applyOptions({ ...DEFAULT_OPTIONS, theme: "default-light" })
})

resetDataButton.addEventListener("click", resetData)

markSavedButton.addEventListener("click", () => {
  editor.markClean()
  updateDirty()
})

downloadButton.addEventListener("click", () => {
  editor.download("json-editor-demo.json")
})

jumpOutputButton.addEventListener("click", () => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
  outputCard.scrollIntoView({
    behavior: reduceMotion ? "auto" : "smooth",
    block: "start",
  })
})

optionsForm.addEventListener("submit", (event) => {
  event.preventDefault()
})

// Tabs
for (const tab of tabs) {
  tab.addEventListener("click", () => activateTab(tab))
}

tabList.addEventListener("keydown", (event) => {
  const target = (event.target as Element | null)?.closest<HTMLButtonElement>(".tab")
  if (!target) return
  const index = tabs.indexOf(target)
  if (index < 0) return

  let next: number
  if (event.key === "ArrowRight") next = (index + 1) % tabs.length
  else if (event.key === "ArrowLeft") next = (index - 1 + tabs.length) % tabs.length
  else if (event.key === "Home") next = 0
  else if (event.key === "End") next = tabs.length - 1
  else return

  event.preventDefault()
  activateTab(tabs[next], true)
})

// Copy active output
copyOutputButton.addEventListener("click", async () => {
  const activeTab = tabs.find((tab) => tab.getAttribute("aria-selected") === "true")
  let text: string

  if (activeTab?.id === "tab-source") text = source.value
  else if (activeTab?.id === "tab-html") text = outputHtml.textContent ?? ""
  else text = outputJson.textContent ?? ""

  const copied = await copyText(text)
  copyOutputButton.textContent = copied ? "Copied" : "Copy failed"
  window.clearTimeout(copyTimer)
  copyTimer = window.setTimeout(() => {
    copyOutputButton.textContent = "Copy"
  }, 1200)
})

// Source editor
source.addEventListener("input", () => {
  sourceError.textContent = ""
  if (sourceTimer !== undefined) window.clearTimeout(sourceTimer)
  sourceTimer = window.setTimeout(applySource, 220)
})

source.addEventListener("blur", () => {
  if (sourceTimer !== undefined) applySource()
})

source.addEventListener("keydown", (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key === "Enter") {
    event.preventDefault()
    applySource()
  }
})

// Editor events
editor.addEventListener("json-change", (event) => {
  const detail = (event as CustomEvent<{ operation: string; pointer: string }>).detail
  changeStatus.textContent = `Last change: ${detail.operation} ${detail.pointer || "/"}`
  sourceError.textContent = ""
  renderOutputs()
  updateDirty()
})

editor.addEventListener("json-dirty", () => {
  updateDirty()
})

editor.addEventListener("json-selection", (event) => {
  const detail = (event as CustomEvent<{ pointer: string | null }>).detail
  selectionStatus.textContent = `Selected: ${detail.pointer ?? "none"}`
})

// Initial state
applyOptions(initialOptions)
editor.data = SAMPLE
editor.markClean()
syncSource(true)
renderOutputs()
updateDirty()
updateMode()
selectionStatus.textContent = "Selected: none"
changeStatus.textContent = "Last change: initial data"

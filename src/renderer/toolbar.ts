export interface ToolbarCallbacks {
  onUndo: () => void
  onRedo: () => void
  onReset: () => void
  onExpandedChange: (expanded: number) => void
  onIndentChange: (indent: number) => void
  onShowDetailsChange: (show: boolean) => void
  onSearch: (term: string) => void
  onNavigate: (direction: 1 | -1) => void
}

export interface ToolbarState {
  indent: number
  expanded: number
  showDetails: boolean
  canUndo: boolean
  canRedo: boolean
  readonly: boolean
}

export interface SearchInfo {
  current: number
  total: number
}

function iconButton(iconClass: string, title: string, label: string): HTMLButtonElement {
  const button = document.createElement("button")
  button.type = "button"
  button.className = "icon-wrapper"
  button.title = title
  button.setAttribute("aria-label", label)
  const icon = document.createElement("span")
  icon.className = `icon ${iconClass}`
  icon.setAttribute("aria-hidden", "true")
  button.appendChild(icon)
  return button
}

function historyIcon(direction: "undo" | "redo"): SVGSVGElement {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg")
  svg.setAttribute("viewBox", "0 0 24 24")
  svg.setAttribute("width", "16")
  svg.setAttribute("height", "16")
  svg.setAttribute("fill", "none")
  svg.setAttribute("stroke", "currentColor")
  svg.setAttribute("stroke-width", "2")
  svg.setAttribute("stroke-linecap", "round")
  svg.setAttribute("stroke-linejoin", "round")
  svg.setAttribute("aria-hidden", "true")

  const paths =
    direction === "undo" ? ["M7 5 3 9l4 4", "M3 9h9a4 4 0 0 1 0 8h-2"] : ["M17 5l4 4-4 4", "M21 9h-9a4 4 0 0 0 0 8h2"]

  for (const definition of paths) {
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path")
    path.setAttribute("d", definition)
    svg.appendChild(path)
  }
  return svg
}

function toolbarGroup(...children: HTMLElement[]): HTMLDivElement {
  const group = document.createElement("div")
  group.className = "toolbar-group"
  group.append(...children)
  return group
}

/**
 * Compact toolbar with the same visual language as `@andypf/json-viewer`.
 * Buttons are ghost controls; icons follow the theme foreground instead of a
 * permanent filled tile.
 */
export class Toolbar {
  readonly element: HTMLDivElement
  #callbacks: ToolbarCallbacks
  #state: ToolbarState
  #searchInput: HTMLInputElement
  #searchCount: HTMLSpanElement
  #prevButton: HTMLButtonElement
  #nextButton: HTMLButtonElement
  #infoIcon: HTMLSpanElement
  #infoButton: HTMLButtonElement
  #undoButton: HTMLButtonElement
  #redoButton: HTMLButtonElement
  #resetButton: HTMLButtonElement
  #outdentButton: HTMLButtonElement

  constructor(state: ToolbarState, callbacks: ToolbarCallbacks) {
    this.#state = { ...state }
    this.#callbacks = callbacks

    const toolbar = document.createElement("div")
    toolbar.className = "toolbar"
    toolbar.setAttribute("part", "toolbar")
    this.element = toolbar

    const options = document.createElement("div")
    options.className = "options"
    toolbar.appendChild(options)

    this.#undoButton = document.createElement("button")
    this.#undoButton.type = "button"
    this.#undoButton.className = "icon-wrapper"
    this.#undoButton.title = "Undo (Ctrl+Z)"
    this.#undoButton.setAttribute("aria-label", "Undo")
    this.#undoButton.dataset.toolbar = "undo"
    this.#undoButton.appendChild(historyIcon("undo"))
    this.#undoButton.addEventListener("click", () => this.#callbacks.onUndo())

    this.#redoButton = document.createElement("button")
    this.#redoButton.type = "button"
    this.#redoButton.className = "icon-wrapper"
    this.#redoButton.title = "Redo (Ctrl+Shift+Z)"
    this.#redoButton.setAttribute("aria-label", "Redo")
    this.#redoButton.dataset.toolbar = "redo"
    this.#redoButton.appendChild(historyIcon("redo"))
    this.#redoButton.addEventListener("click", () => this.#callbacks.onRedo())

    options.appendChild(toolbarGroup(this.#undoButton, this.#redoButton))

    const expandButton = iconButton("plus", "Expand one level", "Expand one level")
    expandButton.dataset.toolbar = "expand"
    expandButton.addEventListener("click", () => {
      this.#callbacks.onExpandedChange(this.#state.expanded + 1)
    })

    const collapseButton = iconButton("minus", "Collapse one level", "Collapse one level")
    collapseButton.dataset.toolbar = "collapse"
    collapseButton.addEventListener("click", () => {
      this.#callbacks.onExpandedChange(Math.max(0, this.#state.expanded - 1))
    })

    options.appendChild(toolbarGroup(expandButton, collapseButton))

    const indentButton = iconButton("indent", "Increase indent", "Increase indent")
    indentButton.dataset.toolbar = "indent"
    indentButton.addEventListener("click", () => {
      this.#callbacks.onIndentChange(this.#state.indent + 1)
    })

    this.#outdentButton = iconButton("outdent", "Decrease indent", "Decrease indent")
    this.#outdentButton.dataset.toolbar = "outdent"
    this.#outdentButton.addEventListener("click", () => {
      this.#callbacks.onIndentChange(Math.max(0, this.#state.indent - 1))
    })

    options.appendChild(toolbarGroup(indentButton, this.#outdentButton))

    this.#infoButton = iconButton("info", "Toggle details", "Toggle details")
    this.#infoButton.dataset.toolbar = "details"
    options.appendChild(toolbarGroup(this.#infoButton))
    this.#infoIcon = this.#infoButton.firstElementChild as HTMLSpanElement
    this.#infoButton.addEventListener("click", () => {
      this.#callbacks.onShowDetailsChange(!this.#state.showDetails)
    })

    const searchWrapper = document.createElement("div")
    searchWrapper.className = "search-wrapper"
    toolbar.appendChild(searchWrapper)

    const searchIcon = document.createElement("span")
    searchIcon.className = "icon search"
    searchIcon.setAttribute("aria-hidden", "true")
    searchWrapper.appendChild(searchIcon)

    this.#searchInput = document.createElement("input")
    this.#searchInput.className = "search-input"
    this.#searchInput.placeholder = "Search"
    this.#searchInput.setAttribute("aria-label", "Search keys and values")
    this.#searchInput.addEventListener("input", () => {
      this.#callbacks.onSearch(this.#searchInput.value)
    })
    this.#searchInput.addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        event.preventDefault()
        this.#callbacks.onNavigate(event.shiftKey ? -1 : 1)
      } else if (event.key === "Escape") {
        this.#searchInput.value = ""
        this.#callbacks.onSearch("")
      }
    })
    searchWrapper.appendChild(this.#searchInput)

    this.#searchCount = document.createElement("span")
    this.#searchCount.className = "search-count"
    this.#searchCount.setAttribute("aria-live", "polite")
    searchWrapper.appendChild(this.#searchCount)

    this.#prevButton = document.createElement("button")
    this.#prevButton.type = "button"
    this.#prevButton.className = "search-button search-nav prev"
    this.#prevButton.title = "Previous match"
    this.#prevButton.setAttribute("aria-label", "Previous match")
    this.#prevButton.textContent = "\u2039"
    this.#prevButton.addEventListener("click", () => this.#callbacks.onNavigate(-1))
    searchWrapper.appendChild(this.#prevButton)

    this.#nextButton = document.createElement("button")
    this.#nextButton.type = "button"
    this.#nextButton.className = "search-button search-nav next"
    this.#nextButton.title = "Next match (Enter)"
    this.#nextButton.setAttribute("aria-label", "Next match")
    this.#nextButton.textContent = "\u203a"
    this.#nextButton.addEventListener("click", () => this.#callbacks.onNavigate(1))
    searchWrapper.appendChild(this.#nextButton)

    const resetButton = iconButton("refresh", "Reset to initial data", "Reset to initial data")
    resetButton.dataset.toolbar = "reset"
    resetButton.addEventListener("click", () => this.#callbacks.onReset())
    this.#resetButton = resetButton
    const footer = toolbarGroup(resetButton)
    footer.classList.add("toolbar-footer")
    toolbar.appendChild(footer)

    this.#renderState()
  }

  setState(next: Partial<ToolbarState>): void {
    this.#state = { ...this.#state, ...next }
    this.#renderState()
  }

  get state(): ToolbarState {
    return { ...this.#state }
  }

  setSearchInfo({ current, total }: SearchInfo): void {
    if (total > 0) {
      this.#searchCount.textContent =
        current >= 0 ? `${current + 1}/${total}` : `${total} match${total === 1 ? "" : "es"}`
    } else {
      this.#searchCount.textContent = ""
    }
    const disabled = total <= 0
    this.#prevButton.disabled = disabled
    this.#nextButton.disabled = disabled
  }

  setSearchTerm(term: string): void {
    if (this.#searchInput.value !== term) {
      this.#searchInput.value = term
    }
  }

  #renderState(): void {
    this.#undoButton.disabled = !this.#state.canUndo
    this.#redoButton.disabled = !this.#state.canRedo
    this.#resetButton.disabled = this.#state.readonly
    this.#outdentButton.disabled = this.#state.indent <= 0

    this.#infoIcon.classList.toggle("active", this.#state.showDetails)
    this.#infoButton.setAttribute("aria-pressed", String(this.#state.showDetails))
  }
}

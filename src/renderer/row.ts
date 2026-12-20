import type { JsonType, JsonValue } from "../types"
import { displayTypeOf, isContainer, isUrl, jsonTypeOf } from "../value"

export interface RowView {
  element: HTMLDivElement
  pointer: string
  key: string | null
  keyIsIndex: boolean
  level: number
  value: JsonValue
  type: JsonType
  hasChildren: boolean
  isEmpty: boolean
  childCount: number
  expanded: boolean
  materialized: boolean
  renderedChildren: number
  entryKeys: string[] | null
  keyElement: HTMLElement | null
  valueElement: HTMLElement | null
  valueWrapper: HTMLElement | null
  typeElement: HTMLElement | null
  expandIcon: HTMLElement | null
  itemsSize: HTMLElement | null
  keyValueWrapper: HTMLElement
  rowClosing: HTMLElement | null
  loadMore: HTMLElement | null
  children: RowView[]
}

export interface CreateRowInput {
  pointer: string
  key: string | null
  keyIsIndex: boolean
  value: JsonValue
  level: number
  expanded: boolean
  childCount: number
}

function span(className: string, text?: string): HTMLSpanElement {
  const element = document.createElement("span")
  element.className = className
  if (text !== undefined) element.textContent = text
  return element
}

function actionButton(action: string, label: string, iconContent: string): HTMLButtonElement {
  const button = document.createElement("button")
  button.type = "button"
  button.className = "icon-wrapper row-action"
  button.dataset.action = action
  button.title = label
  button.setAttribute("aria-label", label)
  if (iconContent === "plus") {
    button.appendChild(span("icon plus"))
  } else {
    button.textContent = iconContent
  }
  return button
}

function formatValue(value: JsonValue): string {
  if (typeof value === "string") return `"${value}"`
  if (value === null) return "null"
  return String(value)
}

export { formatValue }

/**
 * Builds the DOM for a single JSON node. Child rows are attached later by the
 * renderer so that collapsed subtrees are never materialized.
 */
export function createRow(input: CreateRowInput): RowView {
  const { pointer, key, keyIsIndex, value, level, expanded, childCount } = input
  const type = jsonTypeOf(value)
  const hasChildren = isContainer(value)
  const isEmpty = hasChildren && childCount === 0
  const displayType = displayTypeOf(value)

  const element = document.createElement("div")
  element.className = `data-row${hasChildren ? " has-children" : ""}${hasChildren && expanded ? " expanded" : ""}`
  element.dataset.pointer = pointer
  element.dataset.level = String(level)
  element.dataset.type = type
  element.setAttribute("part", "row")
  element.setAttribute("role", "treeitem")
  element.setAttribute("aria-level", String(level + 1))
  element.setAttribute("aria-selected", "false")
  element.tabIndex = -1
  if (hasChildren) element.setAttribute("aria-expanded", String(expanded))
  element.setAttribute("aria-label", key === null ? "Root value" : `Property ${key}`)

  const wrapper = document.createElement("span")
  wrapper.className = "key-value-wrapper"
  element.appendChild(wrapper)

  let expandIcon: HTMLElement | null = null
  if (hasChildren) {
    const iconWrapper = document.createElement("span")
    iconWrapper.className = "icon-wrapper expand-wrapper"
    iconWrapper.dataset.action = "toggle"
    iconWrapper.title = expanded ? "Collapse (Shift+Click to collapse all)" : "Expand (Shift+Click to expand all)"
    expandIcon = span("expand icon clickable")
    iconWrapper.appendChild(expandIcon)
    wrapper.appendChild(iconWrapper)
  }

  let keyElement: HTMLElement | null = null
  if (key !== null) {
    keyElement = span(`key clickable${keyIsIndex ? " number" : ""}`, key)
    keyElement.dataset.role = "key"
    keyElement.title = "Double-click to rename"
    wrapper.appendChild(keyElement)

    const colon = span("colon", ":")
    wrapper.appendChild(colon)
  }

  let valueElement: HTMLElement | null = null
  let valueWrapper: HTMLElement | null = null
  let typeElement: HTMLElement | null = null
  let itemsSize: HTMLElement | null = null

  if (hasChildren) {
    wrapper.appendChild(span("opening-parenthesis", type === "array" ? "[" : "{"))
    wrapper.appendChild(span("ellipsis clickable", "..."))
    wrapper.appendChild(span("closing-parenthesis", type === "array" ? "]" : "}"))

    itemsSize = span("items-size", `${childCount} item${childCount === 1 ? "" : "s"}`)
    wrapper.appendChild(itemsSize)
  } else {
    if (displayType !== "null") {
      typeElement = span("type", displayType)
      typeElement.dataset.role = "type"
    }

    valueWrapper = document.createElement("span")
    valueWrapper.className = `value ${displayType}`
    valueWrapper.setAttribute("part", "value")
    if (typeElement) valueWrapper.appendChild(typeElement)

    valueElement = span("value-data", formatValue(value))
    valueElement.dataset.role = "value"
    valueElement.title = type === "boolean" ? "Click to toggle" : "Click to edit"
    valueWrapper.appendChild(valueElement)
    wrapper.appendChild(valueWrapper)

    if (isUrl(value)) {
      const link = document.createElement("a")
      link.className = "icon-wrapper link-icon-wrapper"
      link.href = value
      link.target = "_blank"
      link.rel = "noopener noreferrer"
      link.title = "Open URL in a new tab"
      link.setAttribute("aria-label", "Open URL in a new tab")
      link.appendChild(span("link icon", "\u2197"))
      wrapper.appendChild(link)
    }
  }

  const actions = document.createElement("span")
  actions.className = "row-actions"
  if (hasChildren) {
    actions.appendChild(actionButton("add", type === "array" ? "Add item" : "Add property", "plus"))
  }
  actions.appendChild(actionButton("menu", "Actions", "\u22ef"))
  wrapper.appendChild(actions)

  const copyWrapper = document.createElement("span")
  copyWrapper.className = "icon-wrapper copy-wrapper"
  copyWrapper.dataset.action = "copy"
  copyWrapper.title = "Copy value"
  copyWrapper.setAttribute("aria-label", "Copy value")
  copyWrapper.appendChild(span("icon copy"))
  wrapper.appendChild(copyWrapper)

  return {
    element,
    pointer,
    key,
    keyIsIndex,
    level,
    value,
    type,
    hasChildren,
    isEmpty,
    childCount,
    expanded,
    materialized: false,
    renderedChildren: 0,
    entryKeys: null,
    keyElement,
    valueElement,
    valueWrapper,
    typeElement,
    expandIcon,
    itemsSize,
    keyValueWrapper: wrapper,
    rowClosing: null,
    loadMore: null,
    children: [],
  }
}

export function updateRowMeta(row: RowView): void {
  if (!isContainer(row.value)) return
  const childCount = Array.isArray(row.value) ? row.value.length : Object.keys(row.value).length
  row.childCount = childCount
  row.isEmpty = childCount === 0
  if (row.itemsSize) {
    row.itemsSize.textContent = `${childCount} item${childCount === 1 ? "" : "s"}`
  }
  row.element.setAttribute("aria-expanded", String(row.expanded))
  row.element.classList.toggle("expanded", row.expanded)
}

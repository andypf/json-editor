import * as React from "react"
import "../component.js"
import type { JsonEditor as JsonEditorElement } from "../component.js"
import type {
  ExpandIconType,
  JsonChangeDetail,
  JsonDirtyDetail,
  JsonInputDetail,
  JsonSelectionDetail,
  JsonValue,
  ThemeDefinition,
} from "../types.js"

export interface JsonEditorProps extends Omit<
  React.HTMLAttributes<JsonEditorElement>,
  "data" | "onChange" | "onInput"
> {
  data?: JsonValue | string
  indent?: number
  expanded?: boolean | number
  theme?: string | ThemeDefinition
  showDataTypes?: boolean
  showToolbar?: boolean
  expandIconType?: ExpandIconType
  showCopy?: boolean
  showSize?: boolean
  showLink?: boolean
  showLineBreaks?: boolean
  showIndentGuides?: boolean
  preserveExpanded?: boolean
  expandEmpty?: boolean
  copyWithKey?: boolean
  readonly?: boolean
  enableUndo?: boolean
  maxUndoSteps?: number
  arrayChunkSize?: number
  onChange?: (detail: JsonChangeDetail) => void
  onInput?: (detail: JsonInputDetail) => void
  onDirty?: (detail: JsonDirtyDetail) => void
  onSelection?: (detail: JsonSelectionDetail) => void
}

/**
 * Thin React wrapper around `<andypf-json-editor>`.
 *
 * Options are assigned as element properties, so the wrapper works with React
 * 18 and 19. The imperative element API is available through a ref.
 */
const JsonEditor = React.forwardRef<JsonEditorElement, JsonEditorProps>(function JsonEditor(props, forwardedRef) {
  const {
    data,
    indent,
    expanded,
    theme,
    showDataTypes,
    showToolbar,
    expandIconType,
    showCopy,
    showSize,
    showLink,
    showLineBreaks,
    showIndentGuides,
    preserveExpanded,
    expandEmpty,
    copyWithKey,
    readonly,
    enableUndo,
    maxUndoSteps,
    arrayChunkSize,
    onChange,
    onInput,
    onDirty,
    onSelection,
    ...elementProps
  } = props

  const elementRef = React.useRef<JsonEditorElement>(null)

  React.useImperativeHandle(forwardedRef, () => elementRef.current as JsonEditorElement, [])

  React.useEffect(() => {
    const element = elementRef.current
    if (!element) return
    element.indent = indent ?? 2
    element.expanded = expanded ?? 1
    element.theme = theme ?? "default-light"
    element.showDataTypes = showDataTypes ?? true
    element.showToolbar = showToolbar ?? false
    element.expandIconType = expandIconType ?? "arrow"
    element.showCopy = showCopy ?? true
    element.showSize = showSize ?? true
    element.showLink = showLink ?? true
    element.showLineBreaks = showLineBreaks ?? false
    element.showIndentGuides = showIndentGuides ?? true
    element.preserveExpanded = preserveExpanded ?? false
    element.expandEmpty = expandEmpty ?? true
    element.copyWithKey = copyWithKey ?? false
    element.readonly = readonly ?? false
    element.enableUndo = enableUndo ?? true
    element.maxUndoSteps = maxUndoSteps ?? 200
    element.arrayChunkSize = arrayChunkSize ?? 100
  }, [
    indent,
    expanded,
    theme,
    showDataTypes,
    showToolbar,
    expandIconType,
    showCopy,
    showSize,
    showLink,
    showLineBreaks,
    showIndentGuides,
    preserveExpanded,
    expandEmpty,
    copyWithKey,
    readonly,
    enableUndo,
    maxUndoSteps,
    arrayChunkSize,
  ])

  React.useEffect(() => {
    if (elementRef.current && data !== undefined) {
      elementRef.current.data = data
    }
  }, [data])

  React.useEffect(() => {
    const element = elementRef.current
    if (!element || !onChange) return
    const handler = (event: Event): void => {
      onChange((event as CustomEvent<JsonChangeDetail>).detail)
    }
    element.addEventListener("json-change", handler)
    return () => element.removeEventListener("json-change", handler)
  }, [onChange])

  React.useEffect(() => {
    const element = elementRef.current
    if (!element || !onInput) return
    const handler = (event: Event): void => {
      onInput((event as CustomEvent<JsonInputDetail>).detail)
    }
    element.addEventListener("json-input", handler)
    return () => element.removeEventListener("json-input", handler)
  }, [onInput])

  React.useEffect(() => {
    const element = elementRef.current
    if (!element || !onDirty) return
    const handler = (event: Event): void => {
      onDirty((event as CustomEvent<JsonDirtyDetail>).detail)
    }
    element.addEventListener("json-dirty", handler)
    return () => element.removeEventListener("json-dirty", handler)
  }, [onDirty])

  React.useEffect(() => {
    const element = elementRef.current
    if (!element || !onSelection) return
    const handler = (event: Event): void => {
      onSelection((event as CustomEvent<JsonSelectionDetail>).detail)
    }
    element.addEventListener("json-selection", handler)
    return () => element.removeEventListener("json-selection", handler)
  }, [onSelection])

  return React.createElement("andypf-json-editor", { ...elementProps, ref: elementRef })
})

export default JsonEditor

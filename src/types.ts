/**
 * Public types for `@andypf/json-editor`.
 */

export type JsonPrimitive = string | number | boolean | null

export type JsonValue = JsonPrimitive | JsonValue[] | { [key: string]: JsonValue }

export type JsonObject = { [key: string]: JsonValue }

export type JsonType = "object" | "array" | "string" | "number" | "boolean" | "null"

export type DisplayType = "object" | "array" | "string" | "int" | "float" | "bool" | "null"

export type ExpandIconType = "arrow" | "square" | "circle"

export type ThemeDefinition = Record<string, string>

export interface JsonEditorOptions {
  indent: number
  expanded: boolean | number
  theme: string | ThemeDefinition
  showDataTypes: boolean
  showToolbar: boolean
  expandIconType: ExpandIconType
  showCopy: boolean
  showSize: boolean
  showLink: boolean
  showLineBreaks: boolean
  showIndentGuides: boolean
  preserveExpanded: boolean
  expandEmpty: boolean
  copyWithKey: boolean
  readonly: boolean
  enableUndo: boolean
  maxUndoSteps: number
  arrayChunkSize: number
}

export type ChangeOperation = "update" | "insert" | "delete" | "rename" | "typechange" | "undo" | "redo" | "reset"

export interface JsonChangeDetail {
  operation: ChangeOperation
  pointer: string
  value?: JsonValue
  previous?: JsonValue
  data: JsonValue
}

export interface JsonSelectionDetail {
  pointer: string | null
  value: JsonValue | null
}

export interface JsonInputDetail {
  pointer: string
  raw: string
  value?: JsonValue
  valid: boolean
}

export interface JsonDirtyDetail {
  dirty: boolean
}

export interface JsonHistoryDetail {
  canUndo: boolean
  canRedo: boolean
}

export interface SearchMatch {
  pointer: string
  side: "key" | "value"
}

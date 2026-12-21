import type { DisplayType, JsonObject, JsonType, JsonValue } from "./types.js"

export function isJsonObject(value: JsonValue): value is JsonObject {
  return typeof value === "object" && value !== null && !Array.isArray(value)
}

export function isContainer(value: JsonValue): value is JsonValue[] | JsonObject {
  return Array.isArray(value) || isJsonObject(value)
}

export function jsonTypeOf(value: JsonValue): JsonType {
  if (value === null) return "null"
  if (Array.isArray(value)) return "array"
  if (isJsonObject(value)) return "object"
  return typeof value as "string" | "number" | "boolean"
}

/**
 * Mirrors the type labels used by `@andypf/json-viewer`.
 */
export function displayTypeOf(value: JsonValue): DisplayType {
  switch (jsonTypeOf(value)) {
    case "number":
      return Number.isInteger(value as number) ? "int" : "float"
    case "boolean":
      return "bool"
    default:
      return jsonTypeOf(value) as DisplayType
  }
}

export function isUrl(value: JsonValue): value is string {
  if (typeof value !== "string") return false
  if (!/^https?:\/\//i.test(value)) return false
  try {
    return Boolean(new URL(value))
  } catch {
    return false
  }
}

export function assertJsonValue(value: unknown, path = "$", seen = new Set<object>()): asserts value is JsonValue {
  if (value === null) return
  const type = typeof value
  if (type === "string" || type === "boolean") return
  if (type === "number") {
    if (!Number.isFinite(value as number)) {
      throw new TypeError(`Invalid JSON number at ${path}`)
    }
    return
  }
  if (type !== "object") {
    throw new TypeError(`Value at ${path} is not JSON serializable`)
  }

  const objectValue = value as object
  if (seen.has(objectValue)) {
    throw new TypeError(`Circular or shared reference at ${path}`)
  }
  seen.add(objectValue)

  if (Array.isArray(objectValue)) {
    // Iterate by index instead of forEach so sparse arrays are rejected.
    for (let index = 0; index < objectValue.length; index += 1) {
      assertJsonValue(objectValue[index], `${path}[${index}]`, seen)
    }
  } else {
    const prototype = Object.getPrototypeOf(objectValue)
    if (prototype !== Object.prototype && prototype !== null) {
      throw new TypeError(`Value at ${path} is not a plain JSON object`)
    }
    for (const [key, child] of Object.entries(objectValue)) {
      assertJsonValue(child, `${path}.${key}`, seen)
    }
  }
}

export function cloneJsonValue<T extends JsonValue>(value: T): T {
  if (typeof structuredClone === "function") {
    return structuredClone(value)
  }
  return JSON.parse(JSON.stringify(value)) as T
}

const JSON_NUMBER = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/

/**
 * Parses a strict JSON number. Unlike `Number()`, this rejects values such as
 * `0x10`, `Infinity` and empty strings that would not be valid JSON.
 */
export function parseJsonNumber(input: string): number | null {
  const trimmed = input.trim()
  if (!JSON_NUMBER.test(trimmed)) return null
  const value = Number(trimmed)
  return Number.isFinite(value) ? value : null
}

import type { JsonObject, JsonValue } from "./types.js"
import { isJsonObject } from "./value.js"

const ARRAY_INDEX = /^(?:0|[1-9]\d*)$/

export function escapeSegment(segment: string): string {
  return segment.replace(/~/g, "~0").replace(/\//g, "~1")
}

export function unescapeSegment(segment: string): string {
  return segment.replace(/~1/g, "/").replace(/~0/g, "~")
}

export function toPointer(segments: readonly string[]): string {
  return segments.map((segment) => `/${escapeSegment(segment)}`).join("")
}

export function parsePointer(pointer: string): string[] {
  if (pointer === "") return []
  if (!pointer.startsWith("/")) {
    throw new Error(`Invalid JSON Pointer "${pointer}": must be empty or start with "/"`)
  }
  return pointer.slice(1).split("/").map(unescapeSegment)
}

export function childPointer(pointer: string, segment: string | number): string {
  return `${pointer}/${escapeSegment(String(segment))}`
}

export function parentPointer(pointer: string): string {
  if (pointer === "") {
    throw new Error("The root pointer has no parent")
  }
  const index = pointer.lastIndexOf("/")
  return index <= 0 ? "" : pointer.slice(0, index)
}

export function lastSegment(pointer: string): string {
  if (pointer === "") {
    throw new Error("The root pointer has no segment")
  }
  return unescapeSegment(pointer.slice(pointer.lastIndexOf("/") + 1))
}

export function arrayIndex(segment: string, length: number, allowEnd: boolean): number {
  if (segment === "-") {
    if (allowEnd) return length
    throw new Error('The "-" token is only valid when inserting')
  }
  if (!ARRAY_INDEX.test(segment)) {
    throw new Error(`Invalid array index "${segment}"`)
  }
  const index = Number(segment)
  const maximum = allowEnd ? length : length - 1
  if (index > maximum) {
    throw new Error(`Array index ${index} is out of bounds`)
  }
  return index
}

export function getAt(root: JsonValue, pointer: string): JsonValue {
  let current = root
  for (const segment of parsePointer(pointer)) {
    if (Array.isArray(current)) {
      current = current[arrayIndex(segment, current.length, false)] as JsonValue
      continue
    }
    if (isJsonObject(current)) {
      if (!Object.prototype.hasOwnProperty.call(current, segment)) {
        throw new Error(`Path "${pointer}" does not exist`)
      }
      current = current[segment] as JsonValue
      continue
    }
    throw new Error(`Cannot resolve "${pointer}" through a primitive value`)
  }
  return current
}

export function parentObject(root: JsonValue, pointer: string): JsonObject {
  const parent = getAt(root, parentPointer(pointer))
  if (!isJsonObject(parent)) {
    throw new Error(`Parent of "${pointer}" is not an object`)
  }
  return parent
}

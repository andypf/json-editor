import { arrayIndex, childPointer, getAt, lastSegment, parentPointer, parsePointer } from "./json-pointer.js"
import type { JsonObject, JsonValue } from "./types.js"
import { isJsonObject } from "./value.js"

export type SetOperation = {
  kind: "set"
  pointer: string
  value: JsonValue
  previous: JsonValue
}

export type InsertOperation = {
  kind: "insert"
  pointer: string
  value: JsonValue
}

export type DeleteOperation = {
  kind: "delete"
  pointer: string
  value: JsonValue
  /** Position in the parent object, used to restore key order on undo. */
  index?: number
}

export type RenameOperation = {
  kind: "rename"
  parent: string
  previousKey: string
  nextKey: string
}

export type Operation = SetOperation | InsertOperation | DeleteOperation | RenameOperation

function defineValue(target: JsonObject, key: string, value: JsonValue): void {
  Object.defineProperty(target, key, {
    value,
    writable: true,
    enumerable: true,
    configurable: true,
  })
}

/**
 * Mutable JSON document addressed by JSON Pointer.
 *
 * The document is the canonical source of truth. Every mutation returns an
 * operation that can be reverted, which keeps undo/redo cheap for large
 * documents (no snapshots).
 */
export class JsonDocument {
  #root: JsonValue

  constructor(root: JsonValue) {
    this.#root = root
  }

  get root(): JsonValue {
    return this.#root
  }

  get(pointer: string): JsonValue {
    return getAt(this.#root, pointer)
  }

  set(pointer: string, value: JsonValue): SetOperation {
    const previous = getAt(this.#root, pointer)
    this.#setRaw(pointer, value)
    return { kind: "set", pointer, value, previous }
  }

  insert(pointer: string, value: JsonValue): InsertOperation {
    const parent = getAt(this.#root, parentPointer(pointer))
    const key = lastSegment(pointer)

    if (Array.isArray(parent)) {
      const index = arrayIndex(key, parent.length, true)
      parent.splice(index, 0, value)
      return { kind: "insert", pointer: childPointer(parentPointer(pointer), index), value }
    }

    if (isJsonObject(parent)) {
      if (Object.prototype.hasOwnProperty.call(parent, key)) {
        throw new Error(`Key "${key}" already exists`)
      }
      defineValue(parent, key, value)
      return { kind: "insert", pointer, value }
    }

    throw new Error(`Cannot insert into a primitive value at "${parentPointer(pointer)}"`)
  }

  delete(pointer: string): DeleteOperation {
    if (pointer === "") {
      throw new Error("The root value cannot be deleted")
    }

    const value = getAt(this.#root, pointer)
    const parent = getAt(this.#root, parentPointer(pointer))
    const key = lastSegment(pointer)

    if (Array.isArray(parent)) {
      parent.splice(arrayIndex(key, parent.length, false), 1)
      return { kind: "delete", pointer, value }
    }

    if (isJsonObject(parent)) {
      if (!Object.prototype.hasOwnProperty.call(parent, key)) {
        throw new Error(`Key "${key}" does not exist`)
      }
      const index = Object.keys(parent).indexOf(key)
      delete parent[key]
      return { kind: "delete", pointer, value, index }
    }

    throw new Error(`Cannot delete from a primitive value at "${parentPointer(pointer)}"`)
  }

  rename(pointer: string, nextKey: string): RenameOperation {
    const parent = parentPointer(pointer)
    const previousKey = lastSegment(pointer)
    this.#renameRaw(parent, previousKey, nextKey)
    return { kind: "rename", parent, previousKey, nextKey }
  }

  apply(operation: Operation): void {
    switch (operation.kind) {
      case "set":
        this.#setRaw(operation.pointer, operation.value)
        return
      case "insert":
        this.#insertRaw(operation.pointer, operation.value)
        return
      case "delete":
        this.#deleteRaw(operation.pointer)
        return
      case "rename":
        this.#renameRaw(operation.parent, operation.previousKey, operation.nextKey)
        return
      default:
        return assertNever(operation)
    }
  }

  revert(operation: Operation): void {
    switch (operation.kind) {
      case "set":
        this.#setRaw(operation.pointer, operation.previous)
        return
      case "insert":
        this.#deleteRaw(operation.pointer)
        return
      case "delete":
        this.#insertRaw(operation.pointer, operation.value, operation.index)
        return
      case "rename":
        this.#renameRaw(operation.parent, operation.nextKey, operation.previousKey)
        return
      default:
        return assertNever(operation)
    }
  }

  #setRaw(pointer: string, value: JsonValue): void {
    if (pointer === "") {
      this.#root = value
      return
    }

    const parent = getAt(this.#root, parentPointer(pointer))
    const key = lastSegment(pointer)

    if (Array.isArray(parent)) {
      parent[arrayIndex(key, parent.length, false)] = value
      return
    }

    if (isJsonObject(parent)) {
      if (!Object.prototype.hasOwnProperty.call(parent, key)) {
        throw new Error(`Key "${key}" does not exist`)
      }
      defineValue(parent, key, value)
      return
    }

    throw new Error(`Cannot set a value on a primitive at "${parentPointer(pointer)}"`)
  }

  #insertRaw(pointer: string, value: JsonValue, index?: number): void {
    if (pointer === "") {
      throw new Error("Cannot insert at the root pointer")
    }

    const parent = getAt(this.#root, parentPointer(pointer))
    const key = lastSegment(pointer)

    if (Array.isArray(parent)) {
      parent.splice(arrayIndex(key, parent.length, true), 0, value)
      return
    }

    if (isJsonObject(parent)) {
      if (Object.prototype.hasOwnProperty.call(parent, key)) {
        throw new Error(`Key "${key}" already exists`)
      }
      if (index === undefined || index >= Object.keys(parent).length) {
        defineValue(parent, key, value)
        return
      }
      this.#insertObjectKeyAt(parent, key, value, index)
      return
    }

    throw new Error(`Cannot insert into a primitive value`)
  }

  #insertObjectKeyAt(parent: JsonObject, key: string, value: JsonValue, index: number): void {
    const entries = Object.entries(parent)
    entries.splice(index, 0, [key, value])
    for (const existingKey of Object.keys(parent)) {
      delete parent[existingKey]
    }
    for (const [entryKey, entryValue] of entries) {
      defineValue(parent, entryKey, entryValue)
    }
  }

  #deleteRaw(pointer: string): void {
    if (pointer === "") {
      throw new Error("The root value cannot be deleted")
    }

    const parent = getAt(this.#root, parentPointer(pointer))
    const key = lastSegment(pointer)

    if (Array.isArray(parent)) {
      parent.splice(arrayIndex(key, parent.length, false), 1)
      return
    }

    if (isJsonObject(parent)) {
      delete parent[key]
      return
    }

    throw new Error(`Cannot delete from a primitive value`)
  }

  #renameRaw(parentPointerValue: string, previousKey: string, nextKey: string): void {
    if (previousKey === nextKey) return

    const parent = getAt(this.#root, parentPointerValue)
    if (!isJsonObject(parent)) {
      throw new Error("Only object keys can be renamed")
    }
    if (!Object.prototype.hasOwnProperty.call(parent, previousKey)) {
      throw new Error(`Key "${previousKey}" does not exist`)
    }
    if (Object.prototype.hasOwnProperty.call(parent, nextKey)) {
      throw new Error(`Key "${nextKey}" already exists`)
    }

    this.#rebuildObjectKey(parent, previousKey, nextKey)
  }

  #rebuildObjectKey(parent: JsonObject, previousKey: string, nextKey: string): void {
    const entries = Object.entries(parent)
    for (const key of Object.keys(parent)) {
      delete parent[key]
    }
    for (const [key, value] of entries) {
      defineValue(parent, key === previousKey ? nextKey : key, value)
    }
  }
}

export function uniqueKey(parent: JsonObject, base = "newKey"): string {
  if (!Object.prototype.hasOwnProperty.call(parent, base)) return base
  let index = 1
  while (Object.prototype.hasOwnProperty.call(parent, `${base}${index}`)) {
    index += 1
  }
  return `${base}${index}`
}

export function pointerExists(root: JsonValue, pointer: string): boolean {
  try {
    getAt(root, pointer)
    return true
  } catch {
    return false
  }
}

export function segmentsOf(pointer: string): string[] {
  return parsePointer(pointer)
}

function assertNever(value: never): never {
  throw new Error(`Unsupported operation: ${JSON.stringify(value)}`)
}

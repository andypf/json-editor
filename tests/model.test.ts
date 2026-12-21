import { describe, expect, it } from "vitest"
import { History } from "../src/history"
import { JsonDocument, uniqueKey } from "../src/model"
import type { JsonValue } from "../src/types"

describe("JsonDocument", () => {
  it("sets values at object and array pointers", () => {
    const document = new JsonDocument({ a: { b: 1 }, list: [1, 2] })
    document.set("/a/b", 2)
    document.set("/list/1", 3)
    expect(document.root).toEqual({ a: { b: 2 }, list: [1, 3] })
  })

  it("replaces the root value", () => {
    const document = new JsonDocument({ a: 1 })
    const operation = document.set("", [1, 2])
    expect(document.root).toEqual([1, 2])
    document.revert(operation)
    expect(document.root).toEqual({ a: 1 })
  })

  it("inserts into objects and arrays", () => {
    const document = new JsonDocument({ list: [1, 3] })
    document.insert("/list/1", 2)
    document.insert("/list/-", 4)
    document.insert("/name", "test")
    expect(document.root).toEqual({ list: [1, 2, 3, 4], name: "test" })
    expect(() => document.insert("/name", "duplicate")).toThrow()
  })

  it("deletes values and can restore them", () => {
    const document = new JsonDocument({ list: [1, 2, 3], a: true })
    const removed = document.delete("/list/1")
    expect(document.root).toEqual({ list: [1, 3], a: true })
    document.revert(removed)
    expect(document.root).toEqual({ list: [1, 2, 3], a: true })
  })

  it("restores object key order when undoing a delete", () => {
    const document = new JsonDocument({ a: 1, b: 2, c: 3 })
    const operation = document.delete("/b")
    expect(Object.keys(document.root as object)).toEqual(["a", "c"])

    document.revert(operation)
    expect(Object.keys(document.root as object)).toEqual(["a", "b", "c"])
  })

  it("does not pollute prototypes when inserting or renaming __proto__", () => {
    const inserted = new JsonDocument({})
    inserted.insert("/__proto__", { polluted: true })
    expect(Object.getPrototypeOf(inserted.root)).toBe(Object.prototype)
    expect(Object.prototype.hasOwnProperty.call(inserted.root, "__proto__")).toBe(true)
    expect(({} as { polluted?: boolean }).polluted).toBeUndefined()

    const renamed = new JsonDocument({ a: 1 })
    renamed.rename("/a", "__proto__")
    expect(Object.getPrototypeOf(renamed.root)).toBe(Object.prototype)
    expect(Object.prototype.hasOwnProperty.call(renamed.root, "__proto__")).toBe(true)
    expect((renamed.root as Record<string, unknown>).__proto__).toBe(1)
    expect(({} as { polluted?: boolean }).polluted).toBeUndefined()
  })

  it("restores __proto__ keys without changing the prototype", () => {
    const document = new JsonDocument(JSON.parse('{"__proto__":1,"a":2}'))
    const operation = document.delete("/a")
    document.revert(operation)
    expect(Object.getPrototypeOf(document.root)).toBe(Object.prototype)
    expect(Object.prototype.hasOwnProperty.call(document.root, "__proto__")).toBe(true)
    expect(Object.keys(document.root as object)).toEqual(["__proto__", "a"])
  })

  it("renames keys while preserving object order", () => {
    const document = new JsonDocument({ a: 1, b: 2, c: 3 })
    const operation = document.rename("/b", "middle")
    expect(Object.keys(document.root as object)).toEqual(["a", "middle", "c"])
    document.revert(operation)
    expect(Object.keys(document.root as object)).toEqual(["a", "b", "c"])
    expect(() => document.rename("/a", "c")).toThrow()
  })

  it("applies and reverts every operation round-trip", () => {
    const document = new JsonDocument({ a: 1, list: [1, 2] })
    const operations = [
      document.set("/a", 2),
      document.insert("/list/1", 9),
      document.delete("/list/0"),
      document.rename("/a", "b"),
    ]

    for (const operation of [...operations].reverse()) {
      document.revert(operation)
    }
    expect(document.root).toEqual({ a: 1, list: [1, 2] })

    for (const operation of operations) {
      document.apply(operation)
    }
    expect(document.root).toEqual({ b: 2, list: [9, 2] })
  })

  it("creates unique keys", () => {
    const parent: JsonValue = { newKey: 1, newKey1: 2 }
    expect(uniqueKey(parent as Record<string, JsonValue>)).toBe("newKey2")
    expect(uniqueKey(parent as Record<string, JsonValue>, "copy")).toBe("copy")
  })
})

describe("History", () => {
  it("moves operations between undo and redo stacks", () => {
    const history = new History(10)
    const operation = {
      kind: "set" as const,
      pointer: "/a",
      value: 2,
      previous: 1,
    }
    history.push(operation)

    expect(history.canUndo).toBe(true)
    expect(history.canRedo).toBe(false)
    expect(history.undo()).toBe(operation)
    expect(history.canUndo).toBe(false)
    expect(history.canRedo).toBe(true)
    expect(history.redo()).toBe(operation)
    expect(history.canUndo).toBe(true)
  })

  it("drops the oldest operations at the limit", () => {
    const history = new History(2)
    for (let index = 0; index < 3; index += 1) {
      history.push({ kind: "set", pointer: `/a/${index}`, value: index, previous: index })
    }
    expect(history.size).toBe(2)
    history.undo()
    history.undo()
    expect(history.canUndo).toBe(false)
  })

  it("clears both stacks", () => {
    const history = new History()
    history.push({ kind: "set", pointer: "/a", value: 1, previous: 0 })
    history.undo()
    history.clear()
    expect(history.canUndo).toBe(false)
    expect(history.canRedo).toBe(false)
  })

  it("tracks stable state ids across undo, redo and branches", () => {
    const history = new History(10)
    const first = { kind: "set" as const, pointer: "/a", value: 1, previous: 0 }
    const second = { kind: "set" as const, pointer: "/a", value: 2, previous: 1 }
    const branch = { kind: "set" as const, pointer: "/a", value: 3, previous: 2 }

    expect(history.currentState).toBe(0)
    history.push(first)
    const firstState = history.currentState
    history.push(second)
    const secondState = history.currentState
    expect(secondState).not.toBe(firstState)

    history.undo()
    expect(history.currentState).toBe(firstState)
    history.undo()
    expect(history.currentState).toBe(0)
    history.redo()
    expect(history.currentState).toBe(firstState)
    history.redo()
    expect(history.currentState).toBe(secondState)

    history.undo()
    history.push(branch)
    expect(history.currentState).not.toBe(secondState)
    expect(history.canRedo).toBe(false)
    history.undo()
    expect(history.currentState).toBe(firstState)
  })
})

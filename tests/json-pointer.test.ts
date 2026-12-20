import { describe, expect, it } from "vitest"
import {
  arrayIndex,
  childPointer,
  escapeSegment,
  getAt,
  lastSegment,
  parentPointer,
  parsePointer,
  toPointer,
  unescapeSegment,
} from "../src/json-pointer"

describe("json-pointer", () => {
  it("escapes and unescapes pointer segments", () => {
    expect(escapeSegment("a/b~c")).toBe("a~1b~0c")
    expect(unescapeSegment("a~1b~0c")).toBe("a/b~c")
  })

  it("builds and parses pointers", () => {
    expect(toPointer(["a", "b/c", "~x"])).toBe("/a/b~1c/~0x")
    expect(parsePointer("/a/b~1c/~0x")).toEqual(["a", "b/c", "~x"])
    expect(parsePointer("")).toEqual([])
  })

  it("computes child, parent and last segment", () => {
    expect(childPointer("/a", 0)).toBe("/a/0")
    expect(parentPointer("/a/b/c")).toBe("/a/b")
    expect(parentPointer("/a")).toBe("")
    expect(lastSegment("/a/b~1c")).toBe("b/c")
  })

  it("resolves values and rejects invalid paths", () => {
    const root = { a: [{ b: 1 }], c: "x" }
    expect(getAt(root, "/a/0/b")).toBe(1)
    expect(getAt(root, "")).toBe(root)
    expect(() => getAt(root, "/a/2")).toThrow()
    expect(() => getAt(root, "/missing")).toThrow()
    expect(() => getAt(root, "a")).toThrow()
  })

  it("validates array indices", () => {
    expect(arrayIndex("0", 2, false)).toBe(0)
    expect(arrayIndex("1", 2, false)).toBe(1)
    expect(arrayIndex("-", 2, true)).toBe(2)
    expect(() => arrayIndex("2", 2, false)).toThrow()
    expect(() => arrayIndex("-", 2, false)).toThrow()
    expect(() => arrayIndex("01", 2, true)).toThrow()
  })
})

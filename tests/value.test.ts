import { describe, expect, it } from "vitest"
import { assertJsonValue, parseJsonNumber } from "../src/value"

describe("JSON value validation", () => {
  it("accepts plain JSON trees", () => {
    expect(() => assertJsonValue({ a: 1, list: [true, null, "x"] })).not.toThrow()
  })

  it("rejects non-finite numbers and undefined values", () => {
    expect(() => assertJsonValue({ a: Number.NaN })).toThrow()
    expect(() => assertJsonValue({ a: Number.POSITIVE_INFINITY })).toThrow()
    expect(() => assertJsonValue({ a: undefined })).toThrow()
  })

  it("rejects sparse arrays", () => {
    const sparse = new Array(2)
    sparse[1] = 1
    expect(() => assertJsonValue(sparse)).toThrow(/not JSON serializable/)
  })

  it("rejects circular and shared references", () => {
    const circular: { self?: unknown } = {}
    circular.self = circular
    expect(() => assertJsonValue(circular)).toThrow(/Circular or shared/)

    const shared = { value: 1 }
    expect(() => assertJsonValue({ first: shared, second: shared })).toThrow(/Circular or shared/)
  })

  it("rejects class instances and date objects", () => {
    expect(() => assertJsonValue(new Date())).toThrow(/plain JSON object/)
    class Example {
      value = 1
    }
    expect(() => assertJsonValue(new Example())).toThrow(/plain JSON object/)
  })
})

describe("parseJsonNumber", () => {
  it("accepts strict JSON numbers", () => {
    expect(parseJsonNumber("42")).toBe(42)
    expect(parseJsonNumber("-1.5")).toBe(-1.5)
    expect(parseJsonNumber("1e3")).toBe(1000)
    expect(parseJsonNumber("-0")).toBe(-0)
  })

  it("rejects non-JSON number syntax", () => {
    expect(parseJsonNumber("0x10")).toBeNull()
    expect(parseJsonNumber("01")).toBeNull()
    expect(parseJsonNumber("1.")).toBeNull()
    expect(parseJsonNumber("")).toBeNull()
    expect(parseJsonNumber("Infinity")).toBeNull()
  })
})

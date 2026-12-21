import { describe, expect, it } from "vitest"
import {
  validateBoolean,
  validateBooleanOrPositiveNumber,
  validatePositiveNumber,
  validateString,
} from "../src/validator"

describe("attribute validators", () => {
  it("parses booleans", () => {
    expect(validateBoolean(true)).toBe(true)
    expect(validateBoolean("false")).toBe(false)
    expect(() => validateBoolean("yes")).toThrow()
    expect(() => validateBoolean(1)).toThrow()
  })

  it("parses positive numbers", () => {
    expect(validatePositiveNumber(2)).toBe(2)
    expect(validatePositiveNumber("3.5")).toBe(3.5)
    expect(validatePositiveNumber("0")).toBe(0)
    expect(() => validatePositiveNumber(-1)).toThrow()
    expect(() => validatePositiveNumber("")).toThrow()
    expect(() => validatePositiveNumber(Number.POSITIVE_INFINITY)).toThrow()
  })

  it("parses booleans or positive numbers", () => {
    expect(validateBooleanOrPositiveNumber(true)).toBe(true)
    expect(validateBooleanOrPositiveNumber("false")).toBe(false)
    expect(validateBooleanOrPositiveNumber(4)).toBe(4)
    expect(validateBooleanOrPositiveNumber("5")).toBe(5)
    expect(() => validateBooleanOrPositiveNumber("x")).toThrow()
  })

  it("validates strings", () => {
    expect(validateString("arrow")).toBe("arrow")
    expect(() => validateString(1)).toThrow()
  })
})

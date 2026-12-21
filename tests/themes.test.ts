import { describe, expect, it } from "vitest"
import { availableThemes, themeForegroundColor, themeStyles } from "../src/index"

describe("themes", () => {
  it("provides the viewer theme names", () => {
    expect(availableThemes.length).toBeGreaterThan(50)
    expect(availableThemes).toContain("default-light")
    expect(availableThemes).toContain("monokai")
  })

  it("generates base16 CSS variables", () => {
    expect(themeStyles("monokai")).toContain("--base00: #272822;")
  })

  it("chooses the highest-contrast foreground for UI icons", () => {
    expect(themeForegroundColor("default-light")).toBe("#181818")
    expect(themeForegroundColor("github")).toBe("#333333")
    expect(themeForegroundColor("material-lighter")).toBe("#666666")
  })

  it("rejects unknown themes and unsafe values", () => {
    expect(() => themeStyles("does-not-exist")).toThrow(/not found/)
    expect(() => themeStyles("__proto__")).toThrow(/not found/)
    expect(() => themeStyles({ base00: "#fff;color:red" })).toThrow(/Invalid theme value/)
    expect(() => themeStyles({ notABaseColor: "#fff" })).toThrow(/Invalid theme value/)
  })

  it("supports custom theme objects and fallbacks", () => {
    expect(themeStyles({ base00: "#000000", base05: "#ffffff" })).toContain("--base00: #000000;")
    expect(themeForegroundColor({ base00: "#ffffff", base05: "#111111", base07: "#999999" })).toBe("#111111")
    expect(themeForegroundColor("does-not-exist")).toBe("var(--base07)")
  })
})

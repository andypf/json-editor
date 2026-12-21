import { availableThemes, themeForegroundColor, themeStyles } from "../dist/esm/themes.js"

const parseHex = (value) => {
  const match = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(value.trim())
  if (!match) return null
  let body = match[1]
  if (body.length === 3)
    body = body
      .split("")
      .map((character) => character + character)
      .join("")
  return [0, 2, 4].map((index) => Number.parseInt(body.slice(index, index + 2), 16) / 255)
}

const luminance = ([red, green, blue]) => {
  const linear = (channel) => (channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4)
  return 0.2126 * linear(red) + 0.7152 * linear(green) + 0.0722 * linear(blue)
}

const contrast = (first, second) => {
  const firstLuminance = luminance(first)
  const secondLuminance = luminance(second)
  return (Math.max(firstLuminance, secondLuminance) + 0.05) / (Math.min(firstLuminance, secondLuminance) + 0.05)
}

const variables = (name) => {
  const result = {}
  for (const match of themeStyles(name).matchAll(/--(base0[0-9A-F]):\s*([^;]+);/gi)) {
    result[match[1].toLowerCase()] = match[2].trim()
  }
  return result
}

const rows = []
for (const name of availableThemes) {
  const theme = variables(name)
  const background = parseHex(theme.base00)
  const button = parseHex(theme.base01)
  const accent = parseHex(theme.base0d)
  const foreground = parseHex(themeForegroundColor(name))
  if (!background || !button || !accent || !foreground) continue

  rows.push({
    name,
    foreground: contrast(foreground, background),
    legacy: contrast(accent, button),
  })
}

const foregroundFailures = rows.filter((row) => row.foreground < 4.5)
const legacyFailures = rows.filter((row) => row.legacy < 3)

rows.sort((first, second) => first.foreground - second.foreground)

console.log("Chosen foreground contrast (base05/06/07 on base00):")
for (const row of rows.slice(0, 10)) {
  console.log(`  ${row.name.padEnd(22)} ${row.foreground.toFixed(2)}:1`)
}
console.log(`  themes below 4.5:1: ${foregroundFailures.length}/${rows.length}`)
console.log(`  legacy accent-on-button below 3:1: ${legacyFailures.length}/${rows.length}`)

if (foregroundFailures.length > 0) {
  console.error("Theme foreground contrast audit failed.")
  process.exitCode = 1
}

import { existsSync } from "node:fs"
import { resolve } from "node:path"
import { pathToFileURL } from "node:url"
import { chromium } from "playwright-core"

const candidates = [
  process.env.CHROME_BIN,
  "/usr/sbin/chromium",
  "/usr/bin/chromium",
  "/usr/bin/chromium-browser",
  "/usr/bin/google-chrome-stable",
  "/usr/bin/google-chrome",
].filter(Boolean)

const executablePath = candidates.find((candidate) => existsSync(candidate))
if (!executablePath) {
  console.warn("Skipping input test: no Chromium found. Set CHROME_BIN to a Chromium executable.")
  process.exit(0)
}

const browser = await chromium.launch({
  executablePath,
  args: ["--no-sandbox", "--disable-gpu"],
})

try {
  const page = await browser.newPage({ viewport: { width: 700, height: 700 } })
  await page.goto(pathToFileURL(resolve("tests/browser/input.html")).href)
  await page.waitForTimeout(300)

  const expectedLength = await page.evaluate(() => {
    const editor = document.getElementById("editor")
    const row = [...editor.shadowRoot.querySelectorAll(".data-row")].find(
      (element) => element.dataset.pointer === "/long"
    )
    if (!row) throw new Error("Long string row is missing")
    const value = row.querySelector('[data-role="value"]')?.textContent ?? ""
    row.querySelector('[data-role="value"]').click()
    return value.slice(1, -1).length
  })
  await page.waitForTimeout(300)

  const result = await page.evaluate(() => {
    const editor = document.getElementById("editor")
    const container = editor.shadowRoot.querySelector(".container").getBoundingClientRect()
    const textarea = editor.shadowRoot.querySelector(".value-input")
    if (!(textarea instanceof HTMLTextAreaElement)) throw new Error("Value editor is missing")
    const rect = textarea.getBoundingClientRect()
    return {
      container: { left: container.left, right: container.right, width: container.width },
      textarea: { left: rect.left, right: rect.right, width: rect.width, height: rect.height },
      scrollWidth: textarea.scrollWidth,
      clientWidth: textarea.clientWidth,
      scrollHeight: textarea.scrollHeight,
      clientHeight: textarea.clientHeight,
      valueLength: textarea.value.length,
      selectionStart: textarea.selectionStart,
      selectionEnd: textarea.selectionEnd,
    }
  })

  const failures = []
  if (result.textarea.right > result.container.right) {
    failures.push({ check: "right edge", textarea: result.textarea, container: result.container })
  }
  if (result.textarea.left < result.container.left) {
    failures.push({ check: "left edge", textarea: result.textarea, container: result.container })
  }
  if (result.scrollWidth > result.clientWidth + 1) {
    failures.push({ check: "horizontal scrollbar", scrollWidth: result.scrollWidth, clientWidth: result.clientWidth })
  }
  if (result.scrollHeight > result.clientHeight + 1) {
    failures.push({ check: "vertical scrollbar", scrollHeight: result.scrollHeight, clientHeight: result.clientHeight })
  }
  if (result.valueLength !== expectedLength) {
    failures.push({ check: "value length", expected: expectedLength, actual: result.valueLength })
  }
  if (result.selectionStart !== expectedLength || result.selectionEnd !== expectedLength) {
    failures.push({
      check: "long value should place the caret at the end",
      selectionStart: result.selectionStart,
      selectionEnd: result.selectionEnd,
      expected: expectedLength,
    })
  }

  if (failures.length > 0) {
    console.error("Long-string editor layout failed:", JSON.stringify(failures, null, 2))
    process.exitCode = 1
  } else {
    console.log("Long-string editor fits the panel and has no inner scrollbars.")
  }
} finally {
  await browser.close()
}

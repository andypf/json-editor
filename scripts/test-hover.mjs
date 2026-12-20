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
  console.warn("Skipping hover test: no Chromium found. Set CHROME_BIN to a Chromium executable.")
  process.exit(0)
}

const browser = await chromium.launch({
  executablePath,
  args: ["--no-sandbox", "--disable-gpu"],
})

try {
  const page = await browser.newPage({ viewport: { width: 900, height: 900 } })
  await page.goto(pathToFileURL(resolve("tests/browser/hover.html")).href)
  await page.waitForTimeout(300)

  const measure = () =>
    page.evaluate(() => {
      const editor = document.getElementById("editor")
      if (!editor?.shadowRoot) throw new Error("Editor is missing")
      return [...editor.shadowRoot.querySelectorAll(".data-row")].map((row) => {
        const rect = row.getBoundingClientRect()
        return {
          pointer: row.dataset.pointer,
          top: Math.round(rect.top * 100) / 100,
          left: Math.round(rect.left * 100) / 100,
          width: Math.round(rect.width * 100) / 100,
          height: Math.round(rect.height * 100) / 100,
        }
      })
    })

  const diff = (before, after) => {
    const previous = new Map(before.map((row) => [row.pointer, row]))
    return after.flatMap((row) => {
      const original = previous.get(row.pointer)
      if (!original) return []
      const changes = {}
      for (const key of ["top", "left", "width", "height"]) {
        if (original[key] !== row[key]) changes[key] = [original[key], row[key]]
      }
      return Object.keys(changes).length > 0 ? [{ pointer: row.pointer, changes }] : []
    })
  }

  const hover = async (pointer) => {
    const point = await page.evaluate((targetPointer) => {
      const editor = document.getElementById("editor")
      const row = [...editor.shadowRoot.querySelectorAll(".data-row")].find(
        (element) => element.dataset.pointer === targetPointer
      )
      if (!row) throw new Error(`Row ${targetPointer} is missing`)
      const header = row.querySelector(".key-value-wrapper")
      const rect = header.getBoundingClientRect()
      return { x: rect.left + 100, y: rect.top + rect.height / 2 }
    }, pointer)

    await page.mouse.move(point.x, point.y)
    await page.waitForTimeout(250)

    return page.evaluate((targetPointer) => {
      const editor = document.getElementById("editor")
      const row = [...editor.shadowRoot.querySelectorAll(".data-row")].find(
        (element) => element.dataset.pointer === targetPointer
      )
      const actions = row.querySelector(".row-actions")
      const link = row.querySelector(".link.icon")
      return {
        actions: actions ? getComputedStyle(actions).opacity : null,
        link: link ? getComputedStyle(link).visibility : null,
      }
    }, pointer)
  }

  const before = await measure()

  const leafState = await hover("/name")
  const afterLeaf = await measure()
  const leafDiff = diff(before, afterLeaf)

  const urlState = await hover("/maintainer/website")
  const afterUrl = await measure()
  const urlDiff = diff(before, afterUrl)

  const longUrlState = await hover("/longUrl")
  const afterLongUrl = await measure()
  const longUrlDiff = diff(before, afterLongUrl)

  const containerState = await hover("/settings")
  const afterContainer = await measure()
  const containerDiff = diff(before, afterContainer)

  const failures = []
  if (leafDiff.length > 0) failures.push({ target: "leaf", diff: leafDiff })
  if (urlDiff.length > 0) failures.push({ target: "url", diff: urlDiff })
  if (longUrlDiff.length > 0) failures.push({ target: "long url", diff: longUrlDiff })
  if (containerDiff.length > 0) failures.push({ target: "container", diff: containerDiff })
  if (leafState.actions !== "1") failures.push({ target: "leaf actions", state: leafState })
  if (urlState.link !== "visible") failures.push({ target: "url link", state: urlState })
  if (longUrlState.link !== "visible") failures.push({ target: "long url link", state: longUrlState })
  if (containerState.actions !== "1") failures.push({ target: "container actions", state: containerState })

  if (failures.length > 0) {
    console.error("Hover layout changed:", JSON.stringify(failures, null, 2))
    process.exitCode = 1
  } else {
    console.log("Hover layout is stable (leaf, URL value, container).")
  }
} finally {
  await browser.close()
}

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

  const alignment = await page.evaluate(() => {
    const editor = document.getElementById("editor")
    if (!editor?.shadowRoot) throw new Error("Editor is missing")
    const rows = [...editor.shadowRoot.querySelectorAll(".data-row")]
    const find = (pointer) => {
      const row = rows.find((element) => element.dataset.pointer === pointer)
      if (!row) throw new Error(`Row ${pointer} is missing`)
      return row
    }
    const rect = (element) => {
      const box = element.getBoundingClientRect()
      return {
        x: box.x,
        y: box.y,
        width: box.width,
        height: box.height,
        cx: box.x + box.width / 2,
        cy: box.y + box.height / 2,
      }
    }

    const container = find("/settings")
    const wrapper = container.querySelector(":scope > .key-value-wrapper > .expand-wrapper")
    const icon = wrapper?.querySelector(".expand")
    const key = container.querySelector(":scope > .key-value-wrapper > .key")
    const leafKey = find("/name").querySelector(":scope > .key-value-wrapper > .key")
    const childKey = find("/settings/theme").querySelector(":scope > .key-value-wrapper > .key")
    const closing = container.querySelector(":scope > .closing-parenthesis")
    const children = container.querySelector(":scope > .children")
    if (!wrapper || !icon || !key || !leafKey || !childKey || !closing || !children) {
      throw new Error("Alignment fixture is incomplete")
    }

    const wrapperBox = rect(wrapper)
    const iconBox = rect(icon)
    const keyBox = rect(key)
    const leafBox = rect(leafKey)
    const childBox = rect(childKey)
    const closingBox = rect(closing)
    const childrenBox = rect(children)

    return {
      iconCenterX: iconBox.cx,
      wrapperCenterX: wrapperBox.cx,
      iconCenterY: iconBox.cy,
      keyCenterY: keyBox.cy,
      containerKeyX: keyBox.x,
      leafKeyX: leafBox.x,
      childKeyX: childBox.x,
      closingX: closingBox.x,
      guideX: childrenBox.x + 0.5,
    }
  })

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
  const close = (a, b) => Math.abs(a - b) <= 1.5
  const alignmentFailures = []
  if (!close(alignment.iconCenterX, alignment.wrapperCenterX)) {
    alignmentFailures.push("expand icon is not horizontally centered in its gutter")
  }
  if (!close(alignment.iconCenterY, alignment.keyCenterY)) {
    alignmentFailures.push("expand icon is not vertically centered on the key line")
  }
  if (!close(alignment.leafKeyX, alignment.containerKeyX)) {
    alignmentFailures.push("leaf and container keys start at different x positions")
  }
  if (!close(alignment.guideX, alignment.wrapperCenterX)) {
    alignmentFailures.push("indent guide is not aligned with the expand icon")
  }
  if (!close(alignment.closingX, alignment.containerKeyX)) {
    alignmentFailures.push("closing bracket is not aligned with the key column")
  }
  if (!close(alignment.childKeyX - alignment.containerKeyX, 16)) {
    alignmentFailures.push("child indentation does not match the tree step")
  }
  if (alignmentFailures.length > 0) {
    failures.push({ target: "alignment", details: alignmentFailures, measurements: alignment })
  }
  if (leafDiff.length > 0) failures.push({ target: "leaf", diff: leafDiff })
  if (urlDiff.length > 0) failures.push({ target: "url", diff: urlDiff })
  if (longUrlDiff.length > 0) failures.push({ target: "long url", diff: longUrlDiff })
  if (containerDiff.length > 0) failures.push({ target: "container", diff: containerDiff })
  if (leafState.actions !== "1") failures.push({ target: "leaf actions", state: leafState })
  if (urlState.link !== "visible") failures.push({ target: "url link", state: urlState })
  if (longUrlState.link !== "visible") failures.push({ target: "long url link", state: longUrlState })
  if (containerState.actions !== "1") failures.push({ target: "container actions", state: containerState })

  if (failures.length > 0) {
    console.error("Hover or alignment check failed:", JSON.stringify(failures, null, 2))
    process.exitCode = 1
  } else {
    console.log("Hover layout is stable and the tree alignment is correct.")
  }
} finally {
  await browser.close()
}

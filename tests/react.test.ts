import * as React from "react"
import { act } from "react"
import { createRoot } from "react-dom/client"
import { afterEach, describe, expect, it } from "vitest"
import type { JsonEditor as JsonEditorElement } from "../src/component"
import JsonEditor from "../src/react/JsonEditor"
import type { JsonChangeDetail } from "../src/types"

;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true

afterEach(() => {
  document.body.replaceChildren()
})

describe("React wrapper", () => {
  it("assigns data and options as properties", async () => {
    const container = document.createElement("div")
    document.body.appendChild(container)
    const root = createRoot(container)
    const changes: JsonChangeDetail[] = []

    await act(async () => {
      root.render(
        React.createElement(JsonEditor, {
          data: { a: 1 },
          showToolbar: true,
          expanded: 2,
          onChange: (detail: JsonChangeDetail) => changes.push(detail),
        })
      )
    })

    const element = container.querySelector("andypf-json-editor") as unknown as JsonEditorElement
    expect(element.getData()).toEqual({ a: 1 })
    expect(element.showToolbar).toBe(true)
    expect(element.expanded).toBe(2)
    expect(element.shadowRoot?.querySelector(".toolbar")).not.toBeNull()

    await act(async () => {
      element.setValue("/a", 2)
    })
    expect(changes.at(-1)).toMatchObject({ operation: "update", pointer: "/a", value: 2 })

    await act(async () => {
      root.render(React.createElement(JsonEditor, { data: { a: 1 }, readonly: false }))
    })
    expect(element.readonly).toBe(false)
    expect(element.showToolbar).toBe(false)

    await act(async () => {
      root.unmount()
    })
  })
})

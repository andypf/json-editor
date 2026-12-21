import type { Operation } from "./model.js"

interface HistoryEntry {
  operation: Operation
  before: number
  after: number
}

/**
 * Operation-based undo/redo stack with stable state identifiers.
 *
 * `currentState` changes whenever the document state changes. It is used by
 * the editor to determine whether the current state still matches the last
 * clean/saved state, including undo, redo and branch changes.
 */
export class History {
  #undo: HistoryEntry[] = []
  #redo: HistoryEntry[] = []
  #limit: number
  #current = 0
  #next = 0

  constructor(limit = 200) {
    this.#limit = Math.max(1, Math.floor(limit))
  }

  get canUndo(): boolean {
    return this.#undo.length > 0
  }

  get canRedo(): boolean {
    return this.#redo.length > 0
  }

  get size(): number {
    return this.#undo.length
  }

  /** Identifier of the current document state. */
  get currentState(): number {
    return this.#current
  }

  push(operation: Operation): void {
    const entry: HistoryEntry = {
      operation,
      before: this.#current,
      after: ++this.#next,
    }
    this.#undo.push(entry)
    if (this.#undo.length > this.#limit) {
      this.#undo.shift()
    }
    this.#redo.length = 0
    this.#current = entry.after
  }

  undo(): Operation | undefined {
    const entry = this.#undo.pop()
    if (!entry) return undefined
    this.#redo.push(entry)
    this.#current = entry.before
    return entry.operation
  }

  redo(): Operation | undefined {
    const entry = this.#redo.pop()
    if (!entry) return undefined
    this.#undo.push(entry)
    this.#current = entry.after
    return entry.operation
  }

  clear(): void {
    this.#undo.length = 0
    this.#redo.length = 0
    this.#current = 0
    this.#next = 0
  }

  setLimit(limit: number): void {
    this.#limit = Math.max(1, Math.floor(limit))
    while (this.#undo.length > this.#limit) {
      this.#undo.shift()
    }
  }
}

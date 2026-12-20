import type { Operation } from "./model"

/**
 * Operation-based undo/redo stack.
 *
 * `undo()` and `redo()` only move operations between stacks. Applying them to
 * the document is the caller's responsibility.
 */
export class History {
  #undo: Operation[] = []
  #redo: Operation[] = []
  #limit: number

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

  push(operation: Operation): void {
    this.#undo.push(operation)
    if (this.#undo.length > this.#limit) {
      this.#undo.shift()
    }
    this.#redo.length = 0
  }

  undo(): Operation | undefined {
    const operation = this.#undo.pop()
    if (operation) {
      this.#redo.push(operation)
    }
    return operation
  }

  redo(): Operation | undefined {
    const operation = this.#redo.pop()
    if (operation) {
      this.#undo.push(operation)
    }
    return operation
  }

  clear(): void {
    this.#undo.length = 0
    this.#redo.length = 0
  }

  setLimit(limit: number): void {
    this.#limit = Math.max(1, Math.floor(limit))
    while (this.#undo.length > this.#limit) {
      this.#undo.shift()
    }
  }
}

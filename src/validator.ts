export function validateBoolean(value: unknown): boolean {
  if (typeof value === "boolean") return value
  if (value === "true") return true
  if (value === "false") return false
  throw new Error("should be a boolean")
}

export function validateString(value: unknown): string {
  if (typeof value === "string") return value
  throw new Error("should be a string")
}

export function validatePositiveNumber(value: unknown): number {
  if (typeof value === "number" && value >= 0 && Number.isFinite(value)) return value
  if (typeof value === "string" && value.trim() !== "") {
    const parsed = Number(value)
    if (Number.isFinite(parsed) && parsed >= 0) return parsed
  }
  throw new Error("should be a positive number")
}

export function validateBooleanOrPositiveNumber(value: unknown): boolean | number {
  if (typeof value === "boolean") return value
  if (typeof value === "number" && value >= 0 && Number.isFinite(value)) return value
  if (value === "true") return true
  if (value === "false") return false
  if (typeof value === "string" && value.trim() !== "") {
    const parsed = Number(value)
    if (Number.isFinite(parsed) && parsed >= 0) return parsed
  }
  throw new Error("should be a boolean or a positive number")
}

/// <reference types="vitest" />

import { defineConfig } from "vitest/config"

export default defineConfig({
  test: {
    environment: "jsdom",
    include: ["tests/**/*.test.ts"],
    restoreMocks: true,
    coverage: {
      provider: "v8",
      reporter: ["text", "json-summary", "json", "html"],
      include: ["src/**/*.{ts,tsx}"],
      exclude: ["src/index.ts", "src/types.ts", "src/globals.d.ts"],
      thresholds: {
        lines: 80,
        statements: 78,
        functions: 82,
        branches: 68,
      },
    },
  },
})

import { readdir, readFile, writeFile } from "node:fs/promises"
import { join } from "node:path"

const root = "dist/types"

function toCjsSpecifier(specifier) {
  return specifier.endsWith(".js") ? `${specifier.slice(0, -3)}.cjs` : specifier
}

function rewriteSpecifiers(source, file) {
  let rewritten = source

  for (const pattern of [
    /(\bfrom\s+["'])(\.{1,2}\/[^"']+)(["'])/g,
    /(\bimport\s+["'])(\.{1,2}\/[^"']+)(["'])/g,
    /(\bimport\s*\(\s*["'])(\.{1,2}\/[^"']+)(["']\s*\))/g,
  ]) {
    rewritten = rewritten.replace(pattern, (_, prefix, specifier, suffix) => {
      if (!specifier.endsWith(".js")) {
        throw new Error(`${file}: relative specifier without .js extension: ${specifier}`)
      }
      return `${prefix}${toCjsSpecifier(specifier)}${suffix}`
    })
  }

  return rewritten
}

async function emitCjsDeclarations(directory) {
  let count = 0
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name)
    if (entry.isDirectory()) {
      count += await emitCjsDeclarations(path)
      continue
    }
    if (!entry.name.endsWith(".d.ts")) continue

    const source = await readFile(path, "utf8")
    await writeFile(path.replace(/\.d\.ts$/, ".d.cts"), rewriteSpecifiers(source, path), "utf8")
    count += 1
  }
  return count
}

const count = await emitCjsDeclarations(root)
console.error(`json-editor: emitted ${count} CJS declaration files`)

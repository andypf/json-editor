import * as esbuild from "esbuild"
import { readFileSync } from "node:fs"
import { relative, resolve } from "node:path"
import postcss from "postcss"
import postcssMinify from "postcss-minify"

const isProduction = process.env.NODE_ENV === "production"
const licenseText = readFileSync("LICENSE.md", "utf-8").trim()

const cssInlinePlugin = {
  name: "css-inline",
  setup(build) {
    build.onResolve({ filter: /\.css\?inline$/ }, (args) => ({
      path: relative(process.cwd(), resolve(args.resolveDir, args.path.replace(/\?inline$/, "")))
        .split("\\")
        .join("/"),
      namespace: "css-inline",
    }))

    build.onLoad({ filter: /.*/, namespace: "css-inline" }, async (args) => {
      const source = readFileSync(args.path, "utf-8")
      const result = await postcss([postcssMinify()]).process(source, { from: undefined })
      return { contents: result.css, loader: "text" }
    })
  },
}

const shared = {
  bundle: true,
  minify: isProduction,
  target: "es2022",
  sourcemap: isProduction ? false : "inline",
  external: ["react"],
  loader: { ".css": "text" },
  plugins: [cssInlinePlugin],
  banner: {
    js: `/*\n${licenseText}\n*/`,
  },
}

if (isProduction) {
  await esbuild.build({
    ...shared,
    entryPoints: {
      index: "src/index.ts",
      "react/JsonEditor": "src/react/JsonEditor.tsx",
      themes: "src/themes.ts",
    },
    outdir: "dist/esm",
    format: "esm",
  })

  await esbuild.build({
    ...shared,
    entryPoints: {
      index: "src/index.ts",
      "react/JsonEditor": "src/react/JsonEditor.tsx",
      themes: "src/themes.ts",
    },
    outdir: "dist/cjs",
    format: "cjs",
    outExtension: { ".js": ".cjs" },
  })

  await esbuild.build({
    ...shared,
    entryPoints: { index: "src/index.ts" },
    outdir: "dist/iife",
    format: "iife",
  })
}

// Demo bundle. This is also the watch entry point for `pnpm dev`.
const demoContext = await esbuild.context({
  ...shared,
  entryPoints: { index: "demo/main.ts" },
  outdir: "demo/build",
  format: "iife",
  minify: false,
  sourcemap: false,
})

const args = process.argv.slice(2)
if (args.includes("--watch")) {
  const { hosts, port } = await demoContext.serve({
    servedir: "demo",
    host: "0.0.0.0",
    port: Number(process.env.PORT ?? 3300),
  })
  const listeningOn = hosts.length > 0 ? hosts.join(", ") : "localhost"
  console.log(`json-editor demo: http://localhost:${port} (listening on ${listeningOn})`)
} else {
  await demoContext.rebuild()
  await demoContext.dispose()
}

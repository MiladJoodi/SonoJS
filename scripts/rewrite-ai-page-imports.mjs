/**
 * Point /ai pages at registry/ai/<name>/<name>.tsx imports.
 */
import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

import { aiExampleParentSlug } from "./ai-example-install-path.mjs"

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..")
const aiDir = path.join(root, "app", "(app)", "ai")

function exportNameFromSource(abs) {
  if (!existsSync(abs)) return null
  const src = readFileSync(abs, "utf8")
  return (
    src.match(/^export function (\w+)/m)?.[1] ??
    src.match(/^export default function (\w+)/m)?.[1] ??
    null
  )
}

function parsePreviews(content) {
  const block = content.match(/const previews = \{([\s\S]*?)\} as const/)?.[1]
  if (!block) return []
  const out = []
  for (const m of block.matchAll(/"([^"]+)":\s*(\w+)/g)) {
    out.push({ registryName: m[1], symbol: m[2] })
  }
  return out
}

function parseExampleDefs(content) {
  const match = content.match(
    /const exampleDefs\s*=\s*(\[[\s\S]*?\n\])\s*(?:export|const)/
  )
  if (!match) return []
  try {
    return Function(`"use strict"; return ${match[1]}`)()
  } catch {
    return []
  }
}

let pages = 0
for (const dir of readdirSync(aiDir, { withFileTypes: true })) {
  if (!dir.isDirectory()) continue
  const pagePath = path.join(aiDir, dir.name, "page.tsx")
  let content = readFileSync(pagePath, "utf8")
  if (!parseExampleDefs(content).length) continue

  const previews = parsePreviews(content)
  const newImports = []
  for (const { registryName } of previews) {
    const parent = aiExampleParentSlug(registryName)
    const abs = path.join(
      root,
      "registry",
      "ai",
      parent,
      registryName,
      `${registryName}.tsx`
    )
    const exportName = exportNameFromSource(abs)
    if (!exportName) {
      console.warn(`${dir.name}: missing ${registryName}`)
      continue
    }
    newImports.push({ exportName, registryName })
  }

  content = content.replace(
    /^import \{[^}]+\} from "@\/registry\/ai\/[^"]+"\n/gm,
    ""
  )

  const anchor = content.match(/import \* as React from "react"\n\n/)?.[0]
  if (!anchor) {
    console.warn(`skip ${dir.name}: no react import anchor`)
    continue
  }

  const importBlock = newImports
    .map(
      ({ exportName, registryName }) =>
        `import { ${exportName} } from "@/registry/ai/${aiExampleParentSlug(registryName)}/${registryName}/${registryName}"`
    )
    .join("\n")

  const previewEntries = newImports
    .map(({ registryName, exportName }) => `  "${registryName}": ${exportName},`)
    .join("\n")

  content = content.replace(
    /const previews = \{[\s\S]*?\} as const/,
    `const previews = {\n${previewEntries}\n} as const`
  )

  content = content.replace(anchor, `${anchor}${importBlock}\n\n`)

  writeFileSync(pagePath, content)
  pages++
}

console.log(`Rewrote imports on ${pages} /ai page(s).`)
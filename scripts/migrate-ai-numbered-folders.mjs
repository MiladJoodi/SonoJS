/**
 * One-time: registry/ai/<parent>/steps.tsx → registry/ai/<parent>-01/<parent>-01.tsx
 * Run: node scripts/migrate-ai-numbered-folders.mjs
 */
import {
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  rmSync,
  unlinkSync,
  writeFileSync,
} from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

import { listPageExampleSources } from "./ai-example-page-sources.mjs"

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..")
const aiDir = path.join(root, "app", "(app)", "ai")
const aiRoot = path.join(root, "registry", "ai")

const SEMANTIC_DIRS = readdirSync(aiRoot, { withFileTypes: true })
  .filter((d) => d.isDirectory() && !/-\d{2}$/.test(d.name))
  .map((d) => d.name)

let moved = 0
for (const pageSlug of readdirSync(aiDir, { withFileTypes: true })) {
  if (!pageSlug.isDirectory()) continue
  const pagePath = path.join(aiDir, pageSlug.name, "page.tsx")
  if (!existsSync(pagePath)) continue
  const sources = listPageExampleSources(pageSlug.name)
  if (!sources.length) continue

  for (const { registryName, sourceRel } of sources) {
    const absSrc = path.join(root, sourceRel)
    if (!existsSync(absSrc)) {
      console.warn(`missing ${sourceRel}`)
      continue
    }
    const destRel = path.join("registry", "ai", registryName, `${registryName}.tsx`)
    const absDest = path.join(root, destRel)
    if (absSrc === absDest) continue
    mkdirSync(path.dirname(absDest), { recursive: true })
    writeFileSync(absDest, readFileSync(absSrc, "utf8"))
    moved++
  }
}

function removeDirIfEmpty(dir) {
  if (!existsSync(dir)) return
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) removeDirIfEmpty(path.join(dir, entry.name))
  }
  const left = readdirSync(dir)
  if (left.length === 0) rmSync(dir, { recursive: true })
}

for (const name of SEMANTIC_DIRS) {
  const dir = path.join(aiRoot, name)
  for (const f of readdirSync(dir)) {
    if (f.endsWith(".tsx") && f !== "_loaders.ts") {
      unlinkSync(path.join(dir, f))
    }
    if (f === "index.ts") unlinkSync(path.join(dir, f))
    if (f === "_loaders.ts") unlinkSync(path.join(dir, f))
  }
  removeDirIfEmpty(dir)
}

console.log(`Migrated ${moved} example file(s) to numbered registry/ai folders.`)
/**
 * Renumber /ai exampleDefs + previews keys to {parentSlug}-01, -02, …
 * Run after adding/reordering examples, then: npm run registry:build
 * Verify: node scripts/verify-ai-example-numbering.mjs
 */
import { readFileSync, readdirSync, writeFileSync } from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

import { parentSlugForPage } from "./ai-example-page-sources.mjs"

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..")
const aiDir = path.join(root, "app", "(app)", "ai")

function parseExampleDefs(content) {
  const match = content.match(
    /const exampleDefs\s*=\s*(\[[\s\S]*?\n\])\s*(?:export|const)/
  )
  if (!match) return null
  try {
    return Function(`"use strict"; return ${match[1]}`)()
  } catch {
    return null
  }
}

function escapeRe(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
}

for (const dir of readdirSync(aiDir, { withFileTypes: true })) {
  if (!dir.isDirectory()) continue
  const file = path.join(aiDir, dir.name, "page.tsx")
  let content = readFileSync(file, "utf8")
  const defs = parseExampleDefs(content)
  if (!defs?.length || !content.includes("const previews")) continue

  const parentSlug = parentSlugForPage(dir.name)

  for (let i = 0; i < defs.length; i++) {
    const oldName = defs[i].name
    const newName = `${parentSlug}-${String(i + 1).padStart(2, "0")}`
    if (oldName === newName) continue

    content = content.replace(
      new RegExp(`(name:\\s*")${escapeRe(oldName)}(")`),
      `$1${newName}$2`
    )
    content = content.replace(
      new RegExp(`("${escapeRe(oldName)}":)`),
      `"${newName}":`
    )
  }

  writeFileSync(file, content)
}
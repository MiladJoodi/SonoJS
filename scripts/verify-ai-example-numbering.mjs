/**
 * Verify /ai pages: exampleDefs, previews, registry JSON, source paths.
 * Run: node scripts/verify-ai-example-numbering.mjs
 */
import { existsSync, readFileSync, readdirSync } from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

import {
  aiExampleInstallRelative,
  aiExampleParentSlug,
} from "./ai-example-install-path.mjs"
import {
  listPageExampleSources,
  parentSlugForPage,
  sourceRelForRegistryName,
} from "./ai-example-page-sources.mjs"
import { aiExampleRegistryItems } from "./ai-example-registry-items.generated.mjs"

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..")
const aiDir = path.join(root, "app", "(app)", "ai")
const rDir = path.join(root, "public", "r")

const NUMBERED = /^[a-z0-9-]+-\d{2}$/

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

function parsePreviewKeys(content) {
  const block = content.match(/const previews = \{([\s\S]*?)\} as const/)?.[1]
  if (!block) return []
  return [...block.matchAll(/"([^"]+)":/g)].map((m) => m[1])
}

const registrySet = new Set(aiExampleRegistryItems.map((i) => i.name))
let errors = []
let pages = 0
let examples = 0

for (const dir of readdirSync(aiDir, { withFileTypes: true })) {
  if (!dir.isDirectory()) continue
  const file = path.join(aiDir, dir.name, "page.tsx")
  const content = readFileSync(file, "utf8")
  const defs = parseExampleDefs(content)
  if (!defs.length) continue
  pages++
  const parent = parentSlugForPage(dir.name)
  const previewKeys = parsePreviewKeys(content)

  if (!content.includes("const previews")) {
    errors.push(`${dir.name}: missing previews map`)
    continue
  }

  defs.forEach((def, i) => {
    examples++
    const expected = `${parent}-${String(i + 1).padStart(2, "0")}`
    if (def.name !== expected) {
      errors.push(
        `${dir.name}: exampleDefs[${i}] name "${def.name}" expected "${expected}"`
      )
    }
    if (!NUMBERED.test(def.name)) {
      errors.push(`${dir.name}: invalid name format "${def.name}"`)
    }
    if (previewKeys[i] !== def.name) {
      errors.push(
        `${dir.name}: previews key[${i}] "${previewKeys[i]}" != def.name "${def.name}"`
      )
    }
    if (!registrySet.has(def.name)) {
      errors.push(`${dir.name}: no registry item for "${def.name}"`)
    }
    const jsonPath = path.join(rDir, `${def.name}.json`)
    if (!existsSync(jsonPath)) {
      errors.push(`${dir.name}: missing public/r/${def.name}.json`)
    } else {
      const json = JSON.parse(readFileSync(jsonPath, "utf8"))
      const wantTarget = aiExampleInstallRelative(def.name)
      const got = json.files?.[0]?.target
      if (got !== wantTarget) {
        errors.push(`${dir.name}: ${def.name} target "${got}" expected "${wantTarget}"`)
      }
    }
    const sourceRel = sourceRelForRegistryName(def.name)
    if (!sourceRel) {
      errors.push(`${dir.name}: cannot resolve source for "${def.name}"`)
    } else {
      const parent = aiExampleParentSlug(def.name)
      const want = `registry/ai/${parent}/${def.name}/${def.name}.tsx`
      if (sourceRel !== want) {
        errors.push(`${dir.name}: source "${sourceRel}" expected "${want}"`)
      }
      const abs = path.join(root, sourceRel.replace(/\//g, path.sep))
      if (!existsSync(abs)) {
        errors.push(`${dir.name}: source missing ${sourceRel}`)
      }
    }
  })

  const sources = listPageExampleSources(dir.name)
  if (sources.length !== defs.length) {
    errors.push(
      `${dir.name}: source list length ${sources.length} != defs ${defs.length}`
    )
  }
}

// Orphan old-style AI example JSON (slug-suffix not -NN)
for (const item of readdirSync(rDir)) {
  if (!item.endsWith(".json") || item === "registry.json") continue
  const name = item.replace(/\.json$/, "")
  if (!aiExampleRegistryItems.some((i) => i.name === name)) continue
  if (!NUMBERED.test(name)) {
    errors.push(`registry item not numbered: ${name}`)
  }
}

if (errors.length) {
  console.error(`FAILED (${errors.length} issues):\n${errors.join("\n")}`)
  process.exit(1)
}

console.log(
  `OK: ${pages} pages, ${examples} numbered examples, ${aiExampleRegistryItems.length} registry items`
)
/**
 * registry/ai/agent-activity-01/agent-activity-01.tsx
 *   → registry/ai/agent-activity/agent-activity-01.tsx
 */
import {
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

import { aiExampleParentSlug } from "./ai-example-install-path.mjs"

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..")
const aiRoot = path.join(root, "registry", "ai")

let moved = 0
for (const entry of readdirSync(aiRoot, { withFileTypes: true })) {
  if (!entry.isDirectory()) continue
  if (!/-\d{2}$/.test(entry.name)) continue

  const registryName = entry.name
  const srcFile = path.join(aiRoot, registryName, `${registryName}.tsx`)
  if (!existsSync(srcFile)) continue

  const parent = aiExampleParentSlug(registryName)
  const destDir = path.join(aiRoot, parent)
  const destFile = path.join(destDir, `${registryName}.tsx`)
  mkdirSync(destDir, { recursive: true })
  writeFileSync(destFile, readFileSync(srcFile, "utf8"))
  moved++

  rmSync(path.join(aiRoot, registryName), { recursive: true, force: true })
}

console.log(`Grouped ${moved} example(s) under parent folders in registry/ai.`)
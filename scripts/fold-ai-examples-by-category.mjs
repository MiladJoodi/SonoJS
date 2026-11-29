/**
 * Per-demo folders → one category folder (registry/ai only).
 * agent-activity-01/agent-activity-01.tsx → agent-activity/agent-activity-01.tsx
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

const aiRoot = path.join(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
  "registry",
  "ai"
)

let moved = 0
for (const entry of readdirSync(aiRoot, { withFileTypes: true })) {
  if (!entry.isDirectory() || !/-\d{2}$/.test(entry.name)) continue
  const registryName = entry.name
  const src = path.join(aiRoot, registryName, `${registryName}.tsx`)
  if (!existsSync(src)) continue
  const parent = aiExampleParentSlug(registryName)
  const destDir = path.join(aiRoot, parent)
  const dest = path.join(destDir, `${registryName}.tsx`)
  mkdirSync(destDir, { recursive: true })
  writeFileSync(dest, readFileSync(src, "utf8"))
  rmSync(path.join(aiRoot, registryName), { recursive: true, force: true })
  moved++
}

console.log(`Folded ${moved} demo(s) into category folders under registry/ai.`)
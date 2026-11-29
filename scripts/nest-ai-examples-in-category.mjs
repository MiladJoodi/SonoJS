/**
 * agent-activity/agent-activity-01.tsx → agent-activity/agent-activity-01/agent-activity-01.tsx
 */
import {
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  renameSync,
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

const NUMBERED = /^.+-(\d{2})\.tsx$/

let moved = 0
for (const cat of readdirSync(aiRoot, { withFileTypes: true })) {
  if (!cat.isDirectory()) continue
  if (/-\d{2}$/.test(cat.name)) continue
  const catDir = path.join(aiRoot, cat.name)

  for (const file of [...readdirSync(catDir)]) {
    if (!NUMBERED.test(file)) continue
    const registryName = file.replace(/\.tsx$/, "")
    if (aiExampleParentSlug(registryName) !== cat.name) continue

    const src = path.join(catDir, file)
    const demoDir = path.join(catDir, registryName)
    const dest = path.join(demoDir, file)
    if (existsSync(dest)) continue
    mkdirSync(demoDir, { recursive: true })
    writeFileSync(dest, readFileSync(src, "utf8"))
    rmSync(src)
    moved++
  }
}

console.log(`Nested ${moved} demo(s) under category folders in registry/ai.`)
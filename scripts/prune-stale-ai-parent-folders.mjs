/**
 * Remove legacy category folders under registry/ai after per-demo unfold.
 */
import { existsSync, readdirSync, rmSync } from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

const aiRoot = path.join(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
  "registry",
  "ai"
)

let removed = 0
for (const entry of readdirSync(aiRoot, { withFileTypes: true })) {
  if (!entry.isDirectory()) continue
  if (/-\d{2}$/.test(entry.name)) continue
  rmSync(path.join(aiRoot, entry.name), { recursive: true, force: true })
  removed++
}

console.log(`Removed ${removed} stale category folder(s) under registry/ai.`)
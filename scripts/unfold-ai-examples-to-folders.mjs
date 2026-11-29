/**
 * registry/ai/agent-activity/agent-activity-01.tsx
 *   → registry/ai/agent-activity-01/agent-activity-01.tsx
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

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..")
const aiRoot = path.join(root, "registry", "ai")

const NUMBERED_FILE = /^(.+)-(\d{2})\.tsx$/

let moved = 0
for (const entry of readdirSync(aiRoot, { withFileTypes: true })) {
  if (!entry.isDirectory()) continue
  if (/-\d{2}$/.test(entry.name)) continue

  const parentDir = path.join(aiRoot, entry.name)
  for (const file of readdirSync(parentDir)) {
    const m = file.match(NUMBERED_FILE)
    if (!m) continue
    const registryName = m[0].replace(/\.tsx$/, "")
    const src = path.join(parentDir, file)
    const destDir = path.join(aiRoot, registryName)
    const dest = path.join(destDir, file)
    mkdirSync(destDir, { recursive: true })
    writeFileSync(dest, readFileSync(src, "utf8"))
    rmSync(src)
    moved++
  }

  if (readdirSync(parentDir).length === 0) {
    rmSync(parentDir, { recursive: true, force: true })
  }
}

// Already per-folder: ensure single-file layout
for (const entry of readdirSync(aiRoot, { withFileTypes: true })) {
  if (!entry.isDirectory() || !/-\d{2}$/.test(entry.name)) continue
  const dir = path.join(aiRoot, entry.name)
  const want = `${entry.name}.tsx`
  const nested = path.join(dir, want)
  if (existsSync(nested)) continue
  const others = readdirSync(dir).filter((f) => f.endsWith(".tsx") && f !== "_loaders.ts")
  if (others.length === 1 && others[0] !== want) {
    writeFileSync(nested, readFileSync(path.join(dir, others[0]), "utf8"))
    rmSync(path.join(dir, others[0]))
  }
}

console.log(`Unfolded ${moved} example(s) into per-demo folders under registry/ai.`)
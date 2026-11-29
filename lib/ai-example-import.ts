import { readFileSync } from "node:fs"
import path from "node:path"

/** Longest slug first — keep in sync with docs-variant-examples EXAMPLE_FOLDERS (AI subset). */
const EXAMPLE_FOLDERS = [
  "agent-activity",
  "agent-activity-2",
  "agent-code-block",
  "ai-sidebar",
  "approval-card",
  "attachment",
  "citations",
  "file-diff",
  "fluid-orb",
  "image-generation",
  "image-generation-2",
  "inline-citation",
  "loading-states",
  "mic-selector",
  "model-selector",
  "open-in-chat",
  "persona",
  "prompt-input-2",
  "prompt-input",
  "queue",
  "reasoning-text",
  "selection-actions",
  "streaming-response",
  "structured-output",
  "task-list",
  "task-rows",
  "terminal",
  "thinking-orbs",
  "todo-list",
  "tool-approval",
  "trace",
  "transcription",
  "voice-ai-orb",
  "voice-selector",
] as const

function exampleSlug(folder: string) {
  const i = folder.lastIndexOf("/")
  return i === -1 ? folder : folder.slice(i + 1)
}

export function aiExampleSourceRelative(exampleName: string): string | null {
  const foldersBySlugLength = [...EXAMPLE_FOLDERS].sort(
    (a, b) => exampleSlug(b).length - exampleSlug(a).length
  )
  for (const folder of foldersBySlugLength) {
    const slug = exampleSlug(folder)
    const prefix = `${slug}-`
    if (!exampleName.startsWith(prefix)) continue
    const file = exampleName.slice(prefix.length)
    return path.posix.join("registry/examples", ...folder.split("/"), `${file}.tsx`)
  }
  return null
}

export function aiExampleImportPath(exampleName: string): string | null {
  const rel = aiExampleSourceRelative(exampleName)
  if (!rel) return null
  return `@/${rel.replace(/\.tsx$/, "")}`
}

export function aiExampleExportSymbol(absPath: string): string | null {
  try {
    const src = readFileSync(absPath, "utf8")
    const fn = src.match(/^export function (\w+)/m)
    if (fn) return fn[1]
    const def = src.match(/^export default function (\w+)/m)
    if (def) return def[1]
  } catch {
    return null
  }
  return null
}
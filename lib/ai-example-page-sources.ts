import { existsSync, readFileSync } from "node:fs"
import path from "node:path"

const PAGE_PARENT: Record<string, string> = {
  "code-block": "agent-code-block",
}

export function parentSlugForPage(pageSlug: string) {
  return PAGE_PARENT[pageSlug] ?? pageSlug
}

export function pageSlugForParent(parentSlug: string) {
  for (const [page, parent] of Object.entries(PAGE_PARENT)) {
    if (parent === parentSlug) return page
  }
  return parentSlug
}

function parsePreviewsOrder(content: string) {
  const block = content.match(/const previews = \{([\s\S]*?)\} as const/)?.[1]
  if (!block) return []
  const symbols: { registryName: string; symbol: string }[] = []
  for (const m of block.matchAll(/"([^"]+)":\s*(\w+)/g)) {
    symbols.push({ registryName: m[1], symbol: m[2] })
  }
  return symbols
}

function symbolToImportPath(content: string, symbol: string) {
  const re = new RegExp(
    `import\\s*\\{[^}]*\\b${symbol}\\b[^}]*\\}\\s*from\\s*["']([^"']+)["']`
  )
  return content.match(re)?.[1] ?? null
}

export function listPageExampleSources(pageSlug: string, cwd = process.cwd()) {
  const pagePath = path.join(cwd, "app", "(app)", "ai", pageSlug, "page.tsx")
  if (!existsSync(pagePath)) return []
  const content = readFileSync(pagePath, "utf8")
  const order = parsePreviewsOrder(content)
  const out: { registryName: string; sourceRel: string }[] = []
  for (const { registryName, symbol } of order) {
    const importPath = symbolToImportPath(content, symbol)
    if (!importPath) continue
    const rel = importPath.replace(/^@\//, "")
    out.push({ registryName, sourceRel: `${rel}.tsx` })
  }
  return out
}

/** Absolute path to registry example source for `agent-activity-01` style names. */
export function aiExampleExportName(
  registryName: string,
  cwd = process.cwd()
): string | null {
  const filePath = aiNumberedExampleFilePath(registryName, cwd)
  if (!filePath) return null
  try {
    const src = readFileSync(filePath, "utf8")
    const fn = src.match(/^export function (\w+)/m)
    if (fn) return fn[1]
    const def = src.match(/^export default function (\w+)/m)
    if (def) return def[1]
  } catch {
    return null
  }
  return null
}

export function aiNumberedExampleFilePath(
  registryName: string,
  cwd = process.cwd()
): string | null {
  const m = registryName.match(/^(.+)-(\d{2})$/)
  if (!m) return null
  const parentSlug = m[1]
  const index = Number.parseInt(m[2], 10) - 1
  const pageSlug = pageSlugForParent(parentSlug)
  const list = listPageExampleSources(pageSlug, cwd)
  const sourceRel = list[index]?.sourceRel
  if (!sourceRel) return null
  return path.join(cwd, ...sourceRel.split("/"))
}
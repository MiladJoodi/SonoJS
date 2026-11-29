/**
 * Resolve registry/ai source path for numbered AI examples (agent-activity-01).
 * Reads import order from previews map on the docs page.
 */
import { readFileSync, existsSync } from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..")

const PAGE_PARENT = {
  "code-block": "agent-code-block",
}

export function parentSlugForPage(pageSlug) {
  return PAGE_PARENT[pageSlug] ?? pageSlug
}

export function pageSlugForParent(parentSlug) {
  for (const [page, parent] of Object.entries(PAGE_PARENT)) {
    if (parent === parentSlug) return page
  }
  return parentSlug
}

function parsePreviewsOrder(content) {
  const block = content.match(/const previews = \{([\s\S]*?)\} as const/)?.[1]
  if (!block) return []
  const symbols = []
  for (const m of block.matchAll(/"([^"]+)":\s*(\w+)/g)) {
    symbols.push({ registryName: m[1], symbol: m[2] })
  }
  return symbols
}

function symbolToImportPath(content, symbol) {
  const re = new RegExp(
    `import\\s*\\{[^}]*\\b${symbol}\\b[^}]*\\}\\s*from\\s*["']([^"']+)["']`
  )
  const m = content.match(re)
  return m?.[1] ?? null
}

/**
 * Ordered list of { registryName, sourceRel } for an /ai page.
 * @param {string} pageSlug e.g. agent-activity
 */
export function listPageExampleSources(pageSlug) {
  const pagePath = path.join(root, "app", "(app)", "ai", pageSlug, "page.tsx")
  if (!existsSync(pagePath)) return []
  const content = readFileSync(pagePath, "utf8")
  const order = parsePreviewsOrder(content)
  const out = []
  for (const { registryName, symbol } of order) {
    const importPath = symbolToImportPath(content, symbol)
    if (!importPath) continue
    const rel = importPath.replace(/^@\//, "").replace(/\//g, path.sep)
    const sourceRel = `${rel}.tsx`.replace(/\\/g, "/")
    out.push({ registryName, sourceRel })
  }
  return out
}

/**
 * @param {string} registryName e.g. agent-activity-03
 */
export function sourceRelForRegistryName(registryName) {
  const m = registryName.match(/^(.+)-(\d{2})$/)
  if (!m) return null
  const parentSlug = m[1]
  const index = Number.parseInt(m[2], 10) - 1
  const pageSlug = pageSlugForParent(parentSlug)
  const list = listPageExampleSources(pageSlug)
  return list[index]?.sourceRel ?? null
}
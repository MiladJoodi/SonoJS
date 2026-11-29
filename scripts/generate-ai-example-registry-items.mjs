/**
 * Build registry:component items for every /ai docs example (per-example CLI).
 * Run: node scripts/generate-ai-example-registry-items.mjs
 */

import { readFileSync, readdirSync, writeFileSync } from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

import {
  aiExampleInstallRelative,
  aiExampleParentSlug,
} from "./ai-example-install-path.mjs"
import { sourceRelForRegistryName } from "./ai-example-page-sources.mjs"

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..")
const aiDir = path.join(root, "app", "(app)", "ai")

const PAGE_PARENT = {
  "code-block": "agent-code-block",
}

const REGISTRY_ALIAS = {
  "code-block": "agent-code-block",
}

const NPM_SKIP = new Set([
  "clsx",
  "tailwind-merge",
  "radix-ui",
  "class-variance-authority",
])

function exampleSourcePath(registryName) {
  if (!/-\d{2}$/.test(registryName)) return null
  const parent = aiExampleParentSlug(registryName)
  return path.join("registry", "ai", parent, registryName, `${registryName}.tsx`)
}

function npmBase(spec) {
  if (spec.startsWith("@")) {
    const at = spec.indexOf("@", 1)
    return at === -1 ? spec : spec.slice(0, at)
  }
  const at = spec.indexOf("@")
  return at === -1 ? spec : spec.slice(0, at)
}

function notableNpm(deps) {
  return [...new Set(deps)]
    .filter((d) => d && !NPM_SKIP.has(npmBase(d)))
    .sort()
}

function parseExampleDefs(content) {
  const match = content.match(
    /const exampleDefs\s*=\s*(\[[\s\S]*?\n\])\s*(?:export|const)/
  )
  if (!match) return []
  try {
    const defs = Function(`"use strict"; return ${match[1]}`)()
    return Array.isArray(defs) ? defs : []
  } catch {
    return []
  }
}

function loadParentMap() {
  const raw = readFileSync(path.join(root, "scripts", "registry-items.mjs"), "utf8")
  /** @type {Map<string, { access?: string, dependencies?: string[], registryDependencies?: string[] }>} */
  const map = new Map()
  const re =
    /\{\s*name:\s*"([^"]+)"[\s\S]*?dependencies:\s*\[([\s\S]*?)\][\s\S]*?(?:registryDependencies:\s*\[([\s\S]*?)\])?[\s\S]*?files:\s*\[/g
  let m
  while ((m = re.exec(raw))) {
    const name = m[1]
    const parseList = (inner) =>
      inner
        ? inner
            .split(",")
            .map((s) => s.replace(/[\s\n"']/g, ""))
            .filter(Boolean)
        : []
    map.set(name, {
      dependencies: parseList(m[2]),
      registryDependencies: m[3] ? parseList(m[3]) : [],
    })
    const accessMatch = raw
      .slice(m.index, m.index + 400)
      .match(/access:\s*"(public|member|pro)"/)
    if (accessMatch) map.get(name).access = accessMatch[1]
  }
  return map
}

function resolveRegistryDep(name) {
  return REGISTRY_ALIAS[name] ?? name
}

function parentForPage(pageSlug) {
  return PAGE_PARENT[pageSlug] ?? pageSlug
}

function buildItems() {
  const parentMap = loadParentMap()
  /** @type {Map<string, object>} */
  const byName = new Map()

  for (const slug of readdirSync(aiDir, { withFileTypes: true })) {
    if (!slug.isDirectory()) continue
    const pagePath = path.join(aiDir, slug.name, "page.tsx")
    let content
    try {
      content = readFileSync(pagePath, "utf8")
    } catch {
      continue
    }
    const defs = parseExampleDefs(content)
    if (defs.length === 0) continue

    const parentSlug = parentForPage(slug.name)
    const parent = parentMap.get(parentSlug) ?? {}

    for (let i = 0; i < defs.length; i++) {
      const def = defs[i]
      const name =
        def.name && /-\d{2}$/.test(def.name)
          ? def.name
          : `${parentSlug}-${String(i + 1).padStart(2, "0")}`

      if (byName.has(name)) continue

      const sourceRel =
        sourceRelForRegistryName(name) ??
        exampleSourcePath(name)?.replace(/\\/g, "/")
      if (!sourceRel) {
        console.warn(`skip ${name}: no source file`)
        continue
      }
      const absSource = path.join(root, sourceRel)
      if (!readFileSync(absSource, { encoding: "utf8", flag: "r" })) {
        console.warn(`skip ${name}: missing ${sourceRel}`)
        continue
      }

      const requires = (def.requires ?? [])
        .map(resolveRegistryDep)
        .filter((r) => r && r !== name)
      const registryDependencies = [
        ...new Set([parentSlug, ...requires]),
      ].sort()

      const dependencies = notableNpm([
        ...(parent.dependencies ?? []),
        ...(def.npmRequires ?? []),
      ])

      const title = def.title ?? name
      const description =
        typeof def.description === "string"
          ? def.description.replace(/`/g, "").slice(0, 200)
          : title

      byName.set(name, {
        name,
        type: "registry:component",
        title,
        description,
        ...(parent.access ? { access: parent.access } : {}),
        dependencies,
        registryDependencies,
        files: [
          {
            path: sourceRel.replace(/\\/g, "/"),
            type: "registry:component",
            target: aiExampleInstallRelative(name),
          },
        ],
      })
    }
  }

  return [...byName.values()].sort((a, b) => a.name.localeCompare(b.name))
}

function emit(items) {
  const body = items
    .map((item) => {
      const deps = item.dependencies.map((d) => `      "${d}",`).join("\n")
      const regDeps = item.registryDependencies
        .map((d) => `      "${d}",`)
        .join("\n")
      const accessLine = item.access
        ? `\n    access: "${item.access}",`
        : ""
      return `  {
    name: "${item.name}",
    type: "registry:component",
    title: ${JSON.stringify(item.title)},
    description: ${JSON.stringify(item.description)},${accessLine}
    dependencies: [
${deps}
    ],
    registryDependencies: [
${regDeps}
    ],
    files: [
      {
        path: "${item.files[0].path}",
        type: "registry:component",
        target: "${item.files[0].target}",
      },
    ],
  }`
    })
    .join(",\n")

  const out = `/** AUTO-GENERATED by scripts/generate-ai-example-registry-items.mjs — do not edit. */
export const aiExampleRegistryItems = [
${body}
]
`
  const target = path.join(root, "scripts", "ai-example-registry-items.generated.mjs")
  writeFileSync(target, out)
  console.log(`Wrote ${items.length} AI example registry items → ${target}`)
}

emit(buildItems())
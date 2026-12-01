import {
  backgroundHref,
  backgroundsCatalog,
  isBackgroundFeatured,
} from "@/lib/backgrounds-catalog"

export type BackgroundsNavPage = {
  title: string
  href: string
  featured?: boolean
  badge?: "new"
}

export type BackgroundsNavGroup = {
  title: string
  pages: BackgroundsNavPage[]
}

/** Spotlight group - first in the sidebar (New badges, no heading); excluded from prev/next. */
export const BACKGROUNDS_FEATURED_GROUP = "Featured"

/** Newest backgrounds shown first in the sidebar spotlight. */
const NEW_BACKGROUND_ORDER = [
  "orb",
  "plasma",
  "meteors",
  "dot-grid",
  "constellation",
]

/** Spotlight set - sidebar first with New badges + gallery pin. */
export function isBackgroundSpotlight(id: string) {
  return (
    id === "orb" ||
    id === "plasma" ||
    id === "meteors" ||
    id === "dot-grid" ||
    id === "constellation"
  )
}

const allBackgroundPages: BackgroundsNavPage[] = [...backgroundsCatalog]
  .sort((a, b) => a.title.localeCompare(b.title))
  .map((e) => ({
    title: e.title,
    href: backgroundHref(e.id),
    featured: isBackgroundFeatured(e.id),
  }))

const featuredBackgroundPages: BackgroundsNavPage[] = [...backgroundsCatalog]
  .filter((e) => isBackgroundSpotlight(e.id))
  .sort((a, b) => {
    const ai = NEW_BACKGROUND_ORDER.indexOf(a.id)
    const bi = NEW_BACKGROUND_ORDER.indexOf(b.id)
    if (ai >= 0 || bi >= 0) {
      if (ai < 0) return 1
      if (bi < 0) return -1
      return ai - bi
    }
    return a.title.localeCompare(b.title)
  })
  .map((e) => ({
    title: e.title,
    href: backgroundHref(e.id),
    featured: isBackgroundFeatured(e.id),
    badge: "new" as const,
  }))

/** Sidebar + index for `/backgrounds` - New spotlight first, then flat A→Z list. */
export const backgroundsNav: {
  top: BackgroundsNavPage[]
  groups: BackgroundsNavGroup[]
} = {
  top: [{ title: "All Backgrounds", href: "/backgrounds" }],
  groups: [
    {
      title: BACKGROUNDS_FEATURED_GROUP,
      pages: featuredBackgroundPages,
    },
    {
      title: "",
      pages: allBackgroundPages,
    },
  ],
}

export function getBackgroundsPages(): BackgroundsNavPage[] {
  return backgroundsNav.groups
    .filter((group) => group.title !== BACKGROUNDS_FEATURED_GROUP)
    .flatMap((group) => group.pages)
}

export function getBackgroundsCurrentLabel(pathname: string): string | null {
  if (pathname === "/backgrounds") return "Backgrounds"
  if (pathname.startsWith("/backgrounds/")) {
    const id = pathname.startsWith("/backgrounds/view/")
      ? pathname.slice("/backgrounds/view/".length)
      : pathname.slice("/backgrounds/".length)
    return backgroundsCatalog.find((e) => e.id === id)?.title ?? "Background"
  }
  const page = getBackgroundsPages().find((p) => p.href === pathname)
  return page?.title ?? null
}

export function getBackgroundsAdjacent(pathname: string): {
  previous: BackgroundsNavPage | null
  next: BackgroundsNavPage | null
} {
  if (pathname === "/backgrounds") {
    const first = getBackgroundsPages()[0]
    return { previous: null, next: first ?? null }
  }

  const pages = getBackgroundsPages()
  const route = pathname.startsWith("/backgrounds/view/")
    ? `/backgrounds/${pathname.slice("/backgrounds/view/".length)}`
    : pathname
  const index = pages.findIndex((p) => p.href === route)
  if (index < 0) return { previous: null, next: null }
  return {
    previous:
      index > 0
        ? pages[index - 1]!
        : { title: "All Backgrounds", href: "/backgrounds" },
    next: index < pages.length - 1 ? pages[index + 1]! : null,
  }
}

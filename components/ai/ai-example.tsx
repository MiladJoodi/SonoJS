"use client"

import * as React from "react"
import { Code2Icon, EyeIcon } from "lucide-react"

import {
  BlockInstallBody,
  prefetchBlockInstall,
  type BlockInstallUsage,
} from "@/components/blocks/block-install-drawer"
import { CopyButton } from "@/components/docs/copy-button"
import { useRegisterPreviewDirection } from "@/components/docs/preview-direction"
import { SoftButton, SoftGroup } from "@/components/docs/soft-toolbar"
import { DirectionProvider, DirectionToggle } from "@/components/direction"
import type { Direction } from "@/lib/direction"
import { cn } from "@/lib/utils"

type View = "preview" | "code"

export function AiExample({
  name,
  title,
  usage = [],
  children,
  previewClassName,
  previewSurface = "transparent",
  previewSize = "default",
  showDirection = true,
  allowOverflow = false,
}: {
  /** Registry item name — CLI, anchor, Code tab install payload. */
  name: string
  /** Toolbar mono label. Falls back to `name`. */
  title?: string
  usage?: BlockInstallUsage[]
  children: React.ReactNode
  previewClassName?: string
  previewSurface?: "transparent" | "canvas" | "card"
  /** Shorter preview stage (orbs, ratings, …). Matches `BlockExample`. */
  previewSize?: "default" | "compact"
  showDirection?: boolean
  allowOverflow?: boolean
}) {
  const compact = previewSize === "compact"
  const [view, setView] = React.useState<View>("preview")
  const [dir, setDir] = React.useState<Direction>("ltr")
  const displayTitle = title ?? name
  const command = `npx @sonojs/ui@latest add ${name}`
  const isPreview = view === "preview"

  useRegisterPreviewDirection(dir, showDirection && isPreview)

  function showCode() {
    prefetchBlockInstall(name, usage)
    setView("code")
  }

  const previewFrameClass = cn(
    "flex min-h-32 items-center justify-center px-3 py-4",
    compact ? "sm:min-h-[12rem] sm:py-6 sm:px-8" : "sm:min-h-[28rem] sm:p-8",
    previewSurface === "canvas" && "bg-canvas",
    allowOverflow &&
      (compact
        ? "relative z-20 min-h-[12rem] items-start justify-center overflow-visible pt-6 pb-10"
        : "relative z-20 min-h-[28rem] items-start justify-center overflow-visible pt-10 pb-16"),
    previewClassName
  )

  return (
    <section
      id={name}
      className="flex w-full min-w-0 scroll-mt-24 flex-col gap-2.5"
    >
      <div
        className={cn(
          "border border-border/70 bg-card",
          view === "code"
            ? "overflow-hidden rounded-t-[12px]"
            : "overflow-visible rounded-[12px]"
        )}
      >
        <div className="flex flex-col gap-2 rounded-t-[12px] border-b border-border/80 bg-card px-3 py-2 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
          <div className="flex min-w-0 flex-wrap items-center gap-2">
            <a
              href={`#${name}`}
              className="min-w-0 max-w-40 shrink truncate rounded-md px-2 py-1.5 font-mono text-[12.5px] text-muted-foreground transition-colors hover:bg-muted/60 hover:text-foreground sm:max-w-64"
            >
              {displayTitle}
            </a>

            {isPreview && showDirection ? (
              <DirectionToggle value={dir} onValueChange={setDir} />
            ) : null}
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-1.5">
            <SoftGroup label="View mode">
              <SoftButton
                label="Preview"
                pressed={isPreview}
                onClick={() => setView("preview")}
              >
                <EyeIcon className="size-3.5 shrink-0" aria-hidden />
                <span className="hidden sm:inline">Preview</span>
              </SoftButton>
              <SoftButton
                label="Code"
                pressed={view === "code"}
                onClick={showCode}
              >
                <Code2Icon className="size-3.5 shrink-0" aria-hidden />
                <span className="hidden sm:inline">Code</span>
              </SoftButton>
            </SoftGroup>

            <CopyButton
              value={command}
              tone="chrome"
              tooltipSide="top"
              tooltipIdle="Copy install command"
              tooltipCopied="Copied - paste in your terminal"
              className="h-8 rounded-md"
            >
              CLI
            </CopyButton>
          </div>
        </div>

        <div className={cn(!isPreview && "hidden")}>
          <div className={previewFrameClass}>
            {showDirection ? (
              <DirectionProvider dir={dir} className="contents">
                {children}
              </DirectionProvider>
            ) : (
              children
            )}
          </div>
        </div>

        {!isPreview ? (
          <div className="max-h-[40rem] w-full overflow-auto">
            <BlockInstallBody name={name} usage={usage} />
          </div>
        ) : null}
      </div>
    </section>
  )
}
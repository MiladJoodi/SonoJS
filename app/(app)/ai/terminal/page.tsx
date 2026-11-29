import * as React from "react"

import { TerminalDefault } from "@/registry/ai/terminal/terminal-01/terminal-01"
import { TerminalComplete } from "@/registry/ai/terminal/terminal-02/terminal-02"





import { ExampleRule } from "@/components/blocks"
import { AiExample, ExampleDescription } from "@/components/ai"
import { buildAiExampleUsage } from "@/lib/ai-example-usage"
import { aiExampleExportName } from "@/lib/ai-example-page-sources"

import {
  DocsApiProps,
  DocsPageHeader,
} from "@/components/docs"
import { aiDocsMetadata } from "@/lib/seo"

export const metadata = aiDocsMetadata("terminal", "Terminal")

const exampleDefs = [
  {
    name: "terminal-01",
    title: "Streaming",
    description:
      "ANSI-colored build output streams in while `isStreaming` is true. Copy and clear sit in the header.",
    requires: ["button", "spinner"],
    npmRequires: ["ansi-to-react", "lucide-react"],
  },
  {
    name: "terminal-02",
    title: "Complete",
    description: "Finished output with `isStreaming={false}` - no caret or status.",
    requires: ["button", "spinner"],
    npmRequires: ["ansi-to-react", "lucide-react"],
  },
]

const previews = {
  "terminal-01": TerminalDefault,
  "terminal-02": TerminalComplete,
} as const

export default function TerminalDocsPage() {
  return (
    <article className="w-full min-w-0 space-y-10">
      <DocsPageHeader
        title="Terminal"
        pathname="/ai/terminal"
        description={
          <p className="leading-relaxed text-muted-foreground">
            A streaming terminal surface for ANSI build and agent logs - copy,
            clear, and an optional streaming caret.
          </p>
        }
      />

      <div className="flex flex-col gap-8">
        {exampleDefs.map((item, index) => {
          const Preview = previews[item.name as keyof typeof previews]
          const exportName = aiExampleExportName(item.name)
          const usage = exportName
            ? buildAiExampleUsage(item.name, exportName)
            : []
          return (
            <React.Fragment key={item.name}>
              {index > 0 ? <ExampleRule /> : null}
              <section className="space-y-3">
                <div className="space-y-1">
                  <h2 className="text-h3">{item.title}</h2>
                  {item.description ? (
                    <p className="text-sm text-muted-foreground">
                      <ExampleDescription text={item.description} />
                    </p>
                  ) : null}
                </div>
                <AiExample name={item.name} title={item.name} usage={usage}>
                  <Preview />
                </AiExample>
              </section>
            </React.Fragment>
          )
        })}
      </div>

      <section className="space-y-3">
        <h2 className="text-h3">Props</h2>
        <DocsApiProps
          rows={[
            {
              name: "output",
              type: "string",
              description: "Full terminal text (ANSI escapes supported).",
            },
            {
              name: "isStreaming",
              type: "boolean",
              defaultValue: "false",
              description: "Shows status + caret while true.",
            },
            {
              name: "autoScroll",
              type: "boolean",
              defaultValue: "true",
              description: "Keep the viewport pinned to the latest line.",
            },
            {
              name: "onClear",
              type: "() => void",
              description: "Enables the clear action in the header.",
            },
            {
              name: "children",
              type: "ReactNode",
              description:
                "Compose `TerminalHeader` / `TerminalContent`, or omit for the default chrome.",
            },
          ]}
        />
      </section>
    </article>
  )
}

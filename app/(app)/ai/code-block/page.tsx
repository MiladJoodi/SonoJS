import * as React from "react"

import { AgentCodeBlockStreaming } from "@/registry/ai/agent-code-block/agent-code-block-01/agent-code-block-01"
import { AgentCodeBlockDefault } from "@/registry/ai/agent-code-block/agent-code-block-02/agent-code-block-02"





import { ExampleRule } from "@/components/blocks"
import { AiExample, ExampleDescription } from "@/components/ai"
import { buildAiExampleUsage } from "@/lib/ai-example-usage"
import { aiExampleExportName } from "@/lib/ai-example-page-sources"

import {
  DocsApiProps,
  DocsPageHeader,
} from "@/components/docs"
import { aiDocsMetadata } from "@/lib/seo"

export const metadata = aiDocsMetadata("code-block", "Code Block")

const exampleDefs = [
  {
    name: "agent-code-block-01",
    title: "Streaming",
    description:
      "`status=\"streaming\"` shows Writing and auto-scrolls as tokens arrive. Replay remounts the stream.",
    requires: ["agent-code"],
    npmRequires: ["lucide-react", "motion", "shiki"],
  },
  {
    name: "agent-code-block-02",
    title: "Ready",
    description:
      "Complete AI code surface with filename, language, line numbers, and copy.",
    requires: ["agent-code"],
    npmRequires: ["lucide-react", "motion", "shiki"],
  },
]

const previews = {
  "agent-code-block-01": AgentCodeBlockStreaming,
  "agent-code-block-02": AgentCodeBlockDefault,
} as const

export default function CodeBlockDocsPage() {
  return (
    <article className="w-full min-w-0 space-y-10">
      <DocsPageHeader
        title="Code Block"
        pathname="/ai/code-block"
        description={
          <p className="leading-relaxed text-muted-foreground">
            A syntax-highlighted code block for AI-generated code, with copy
            support - streaming Writing status, line numbers, and highlights.
            Content stays{" "}
            <code className="sono-inline-code">dir=&quot;ltr&quot;</code>.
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
              name: "code",
              type: "string",
              defaultValue: "-",
              description: "Source text to highlight.",
            },
            {
              name: "language",
              type: "AgentCodeLanguage",
              defaultValue: '"typescript"',
              description: "Highlighter language.",
            },
            {
              name: "filename",
              type: "ReactNode",
              defaultValue: "-",
              description: "Optional filename in the header.",
            },
            {
              name: "status",
              type: '"streaming" | "complete"',
              defaultValue: '"complete"',
              description: "Shows Writing vs Ready in the header.",
            },
            {
              name: "showLineNumbers",
              type: "boolean",
              defaultValue: "true",
              description: "Renders a gutter with line numbers.",
            },
            {
              name: "highlightLines",
              type: "number[]",
              defaultValue: "[]",
              description: "1-based line numbers to tint.",
            },
            {
              name: "maxHeight",
              type: "number",
              defaultValue: "280",
              description: "Scroll viewport max height in pixels.",
            },
            {
              name: "wrap",
              type: "boolean",
              defaultValue: "false",
              description: "Wrap long lines instead of horizontal scroll.",
            },
            {
              name: "copyable",
              type: "boolean",
              defaultValue: "true",
              description: "Shows the copy control in the header.",
            },
            {
              name: "onCopy",
              type: "() => void",
              defaultValue: "-",
              description: "Optional override for the copy action.",
            },
            {
              name: "className",
              type: "string",
              defaultValue: "-",
              description: "Optional class names on the root.",
            },
          ]}
        />
      </section>
    </article>
  )
}

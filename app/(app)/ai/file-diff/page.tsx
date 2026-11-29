import * as React from "react"

import { FileDiffDefault } from "@/registry/ai/file-diff/file-diff-01/file-diff-01"
import { FileDiffComplete } from "@/registry/ai/file-diff/file-diff-02/file-diff-02"





import { ExampleRule } from "@/components/blocks"
import { AiExample, ExampleDescription } from "@/components/ai"
import { buildAiExampleUsage } from "@/lib/ai-example-usage"
import { aiExampleExportName } from "@/lib/ai-example-page-sources"

import {
  DocsApiProps,
  DocsPageHeader,
} from "@/components/docs"
import { aiDocsMetadata } from "@/lib/seo"

export const metadata = aiDocsMetadata("file-diff", "File Diff")

const exampleDefs = [
  {
    name: "file-diff-01",
    title: "Streaming",
    description:
      "Lines stream in while `status=\"streaming\"`, then settle to complete. Replay remounts the cycle.",
    requires: ["agent-code", "agent-disclosure"],
    npmRequires: ["lucide-react", "motion", "shiki"],
  },
  {
    name: "file-diff-02",
    title: "Complete",
    description:
      "A finished diff with copy support and `collapseOnComplete={false}`.",
    requires: ["agent-code", "agent-disclosure"],
    npmRequires: ["lucide-react", "motion", "shiki"],
  },
]

const previews = {
  "file-diff-01": FileDiffDefault,
  "file-diff-02": FileDiffComplete,
} as const

export default function FileDiffDocsPage() {
  return (
    <article className="w-full min-w-0 space-y-10">
      <DocsPageHeader
        title="File Diff"
        pathname="/ai/file-diff"
        description={
          <p className="leading-relaxed text-muted-foreground">
            A collapsible code diff that shows added and removed lines -
            streaming apply state, syntax tokens via{" "}
            <code className="rounded bg-muted px-1 py-0.5 text-[0.85em]">
              agent-code
            </code>
            , and optional copy.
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
              name: "file",
              type: "ReactNode",
              defaultValue: "-",
              description: "Filename shown in the disclosure trigger.",
            },
            {
              name: "lines",
              type: "FileDiffLine[]",
              defaultValue: "-",
              description: "Diff rows with type, line numbers, and content.",
            },
            {
              name: "status",
              type: '"streaming" | "complete"',
              defaultValue: '"streaming"',
              description: "Spinner while applying; check when complete.",
            },
            {
              name: "open / defaultOpen",
              type: "boolean",
              defaultValue: "true",
              description: "Controlled or uncontrolled open state.",
            },
            {
              name: "collapseOnComplete",
              type: "boolean",
              defaultValue: "true",
              description: "Auto-collapses when streaming finishes.",
            },
            {
              name: "language",
              type: "AgentCodeLanguage",
              defaultValue: '"typescript"',
              description: "Highlighter language for line tokens.",
            },
            {
              name: "copyText / onCopy",
              type: "string / () => void",
              defaultValue: "-",
              description: "Enables the copy control in the panel footer.",
            },
            {
              name: "maxHeight",
              type: "number",
              defaultValue: "220",
              description: "Scroll viewport max height in pixels.",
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

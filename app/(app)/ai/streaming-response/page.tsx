import * as React from "react"

import { StreamingResponseDefault } from "@/registry/ai/streaming-response/streaming-response-01/streaming-response-01"
import { StreamingResponseComplete } from "@/registry/ai/streaming-response/streaming-response-02/streaming-response-02"





import { ExampleRule } from "@/components/blocks"
import { AiExample, ExampleDescription } from "@/components/ai"
import { buildAiExampleUsage } from "@/lib/ai-example-usage"
import { aiExampleExportName } from "@/lib/ai-example-page-sources"

import {
  DocsApiProps,
  DocsPageHeader,
} from "@/components/docs"
import { aiDocsMetadata } from "@/lib/seo"

export const metadata = aiDocsMetadata(
  "streaming-response",
  "Streaming Response"
)

const exampleDefs = [
  {
    name: "streaming-response-01",
    title: "Streaming",
    description:
      "Tokens stream in while `status=\"streaming\"`, then actions and sources appear. Replay remounts.",
    requires: ["agent-disclosure", "citations"],
    npmRequires: ["lucide-react", "motion"],
  },
  {
    name: "streaming-response-02",
    title: "Complete",
    description:
      "Copy, feedback, and a sources disclosure with `CitationStack` / `CitationList`.",
    requires: ["agent-disclosure", "citations"],
    npmRequires: ["lucide-react", "motion"],
  },
]

const previews = {
  "streaming-response-01": StreamingResponseDefault,
  "streaming-response-02": StreamingResponseComplete,
} as const

export default function StreamingResponseDocsPage() {
  return (
    <article className="w-full min-w-0 space-y-10">
      <DocsPageHeader
        title="Streaming Response"
        pathname="/ai/streaming-response"
        description={
          <p className="leading-relaxed text-muted-foreground">
            A streaming AI response surface with sources and feedback actions -
            copy, retry, thumbs, and a citations disclosure via{" "}
            <code className="rounded bg-muted px-1 py-0.5 text-[0.85em]">
              agent-disclosure
            </code>
            .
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
              name: "children",
              type: "ReactNode",
              defaultValue: "-",
              description: "Response body (text or rendered markdown).",
            },
            {
              name: "status",
              type: '"streaming" | "complete" | "error"',
              defaultValue: '"streaming"',
              description: "Controls busy state and when actions appear.",
            },
            {
              name: "copyText / onCopy",
              type: "string / () => void",
              defaultValue: "-",
              description: "Enables the copy action.",
            },
            {
              name: "onRetry",
              type: "() => void",
              defaultValue: "-",
              description: "Shows a retry control when provided.",
            },
            {
              name: "sources",
              type: "CitationItem[]",
              defaultValue: "[]",
              description: "Optional footer sources stack + list.",
            },
            {
              name: "feedback / onFeedbackChange",
              type: '"up" | "down" | null',
              defaultValue: "null",
              description: "Thumbs up/down after complete.",
            },
            {
              name: "showActions",
              type: "boolean",
              defaultValue: "true",
              description: "Hide the action row without changing status.",
            },
            {
              name: "announce",
              type: "boolean",
              defaultValue: "true",
              description: "aria-live polite on the content region.",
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

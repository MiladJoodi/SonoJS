import * as React from "react"

import { QueueDefault } from "@/registry/ai/queue/queue-01/queue-01"





import { ExampleRule } from "@/components/blocks"
import { AiExample, ExampleDescription } from "@/components/ai"
import { buildAiExampleUsage } from "@/lib/ai-example-usage"
import { aiExampleExportName } from "@/lib/ai-example-page-sources"

import {
  DocsApiProps,
  DocsPageHeader,
} from "@/components/docs"
import { aiDocsMetadata } from "@/lib/seo"

export const metadata = aiDocsMetadata("queue", "Queue")

const exampleDefs = [
  {
    name: "queue-01",
    title: "Queued messages & todos",
    description:
      "Collapsible sections for pending prompts and todos. Hover an item for send/remove actions; attachments render as images or file chips.",
    requires: ["button", "collapsible", "scroll-area"],
    npmRequires: ["lucide-react"],
  },
]

const previews = {
  "queue-01": QueueDefault,
} as const

export default function QueueDocsPage() {
  return (
    <article className="w-full min-w-0 space-y-10">
      <DocsPageHeader
        title="Queue"
        pathname="/ai/queue"
        description={
          <p className="leading-relaxed text-muted-foreground">
            Collapsible sections for queued messages, todos, and attachments -
            built for AI workflow progress and pending work.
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
              name: "defaultOpen",
              type: "boolean",
              defaultValue: "true",
              description: "`QueueSection` - start expanded.",
            },
            {
              name: "completed",
              type: "boolean",
              defaultValue: "false",
              description:
                "`QueueItemIndicator` / `Content` / `Description` - muted + strike-through.",
            },
            {
              name: "count / label",
              type: "number / string",
              description: "`QueueSectionLabel` - e.g. `3 Queued`.",
            },
            {
              name: "QueueMessage / QueueTodo",
              type: "types",
              description:
                "Optional data shapes for message parts and todo status.",
            },
          ]}
        />
      </section>
    </article>
  )
}

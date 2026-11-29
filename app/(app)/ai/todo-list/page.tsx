import * as React from "react"

import { TodoListDefault } from "@/registry/ai/todo-list/todo-list-01/todo-list-01"
import { TodoListComplete } from "@/registry/ai/todo-list/todo-list-02/todo-list-02"





import { ExampleRule } from "@/components/blocks"
import { AiExample, ExampleDescription } from "@/components/ai"
import { buildAiExampleUsage } from "@/lib/ai-example-usage"
import { aiExampleExportName } from "@/lib/ai-example-page-sources"

import {
  DocsApiProps,
  DocsPageHeader,
} from "@/components/docs"
import { aiDocsMetadata } from "@/lib/seo"

export const metadata = aiDocsMetadata("todo-list", "Todo List")

const exampleDefs = [
  {
    name: "todo-list-01",
    title: "Live progress",
    description:
      "Items advance from pending through in-progress to completed. The header count rolls, and Replay remounts the cycle.",
    requires: ["agent-disclosure"],
    npmRequires: ["lucide-react", "motion"],
  },
  {
    name: "todo-list-02",
    title: "Settled",
    description:
      "A finished list with completed and cancelled rows. `collapseOnComplete={false}` keeps it open.",
    requires: ["agent-disclosure"],
    npmRequires: ["lucide-react", "motion"],
  },
]

const previews = {
  "todo-list-01": TodoListDefault,
  "todo-list-02": TodoListComplete,
} as const

export default function TodoListDocsPage() {
  return (
    <article className="w-full min-w-0 space-y-10">
      <DocsPageHeader
        title="Todo List"
        pathname="/ai/todo-list"
        description={
          <p className="leading-relaxed text-muted-foreground">
            A collapsible task list that shows an AI agent&apos;s plan and
            progress - status icons, rolling counts, and disclosure animation.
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
              name: "items",
              type: "TodoItem[]",
              defaultValue: "-",
              description: "Tasks with id, title, and optional status/detail.",
            },
            {
              name: "title",
              type: "ReactNode",
              defaultValue: '"To-dos"',
              description: "Header label next to the list icon.",
            },
            {
              name: "open / defaultOpen",
              type: "boolean",
              defaultValue: "true",
              description: "Controlled or uncontrolled disclosure state.",
            },
            {
              name: "onOpenChange",
              type: "(open: boolean) => void",
              defaultValue: "-",
              description: "Fires when the header expands or collapses.",
            },
            {
              name: "collapseOnComplete",
              type: "boolean",
              defaultValue: "true",
              description: "Auto-collapses when every item is completed.",
            },
            {
              name: "maxHeight",
              type: "number",
              defaultValue: "248",
              description: "Scroll viewport max height in pixels.",
            },
            {
              name: "className",
              type: "string",
              defaultValue: "-",
              description: "Optional class names on the root section.",
            },
          ]}
        />
      </section>
    </article>
  )
}

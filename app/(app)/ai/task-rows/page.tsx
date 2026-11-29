import * as React from "react"

import { TaskRowsCards } from "@/registry/ai/task-rows/task-rows-01/task-rows-01"
import { TaskRowsList } from "@/registry/ai/task-rows/task-rows-02/task-rows-02"





import { ExampleRule } from "@/components/blocks"
import { AiExample, ExampleDescription } from "@/components/ai"
import { buildAiExampleUsage } from "@/lib/ai-example-usage"
import { aiExampleExportName } from "@/lib/ai-example-page-sources"

import {
  DocsApiProps,
  DocsPageHeader,
} from "@/components/docs"
import { aiDocsMetadata } from "@/lib/seo"

export const metadata = aiDocsMetadata("task-rows", "Task Rows")

const exampleDefs = [
  {
    name: "task-rows-01",
    title: "Cards",
    description:
      "Separate elevated rows that auto-advance through running and completed states. Replay remounts the timeline.",
    npmRequires: ["lucide-react"],
  },
  {
    name: "task-rows-02",
    title: "List",
    description:
      "`variant=\"list\"` groups the same progress rows into one bordered surface.",
    npmRequires: ["lucide-react"],
  },
]

const previews = {
  "task-rows-01": TaskRowsCards,
  "task-rows-02": TaskRowsList,
} as const

export default function TaskRowsDocsPage() {
  return (
    <article className="w-full min-w-0 space-y-10">
      <DocsPageHeader
        title="Task Rows"
        pathname="/ai/task-rows"
        description={
          <p className="leading-relaxed text-muted-foreground">
            Expandable task rows that show an AI agent&apos;s live progress -
            status icons, amounts, and nested detail lines.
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
              name: "variant",
              type: '"cards" | "list"',
              defaultValue: '"cards"',
              description:
                "Cards keeps each row separate; list groups them into one surface.",
            },
            {
              name: "className",
              type: "string",
              defaultValue: "-",
              description: "Optional class names on the root container.",
            },
          ]}
        />
      </section>
    </article>
  )
}

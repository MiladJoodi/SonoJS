import * as React from "react"

import { StructuredOutputDefault } from "@/registry/ai/structured-output/structured-output-01/structured-output-01"
import { StructuredOutputCustom } from "@/registry/ai/structured-output/structured-output-02/structured-output-02"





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
  "structured-output",
  "Structured Output"
)

const exampleDefs = [
  {
    name: "structured-output-01",
    title: "Default",
    description:
      "Default model pricing rows with brand icons for GPT, Claude, and Llama.",
  },
  {
    name: "structured-output-02",
    title: "Custom rows",
    description:
      "Pass `rows` to compare any models - icons resolve from the model name prefix.",
  },
]

const previews = {
  "structured-output-01": StructuredOutputDefault,
  "structured-output-02": StructuredOutputCustom,
} as const

export default function StructuredOutputDocsPage() {
  return (
    <article className="w-full min-w-0 space-y-10">
      <DocsPageHeader
        title="Structured Output"
        pathname="/ai/structured-output"
        description={
          <p className="leading-relaxed text-muted-foreground">
            A structured table for comparing AI models and their results -
            model, context window, and input price.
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
              name: "rows",
              type: "DataTableRow[]",
              defaultValue: "gpt / claude / llama",
              description:
                "Rows with `model`, `context`, and `price`. Icons follow the model prefix.",
            },
            {
              name: "className",
              type: "string",
              defaultValue: "-",
              description: "Optional class names on the table root.",
            },
          ]}
        />
      </section>
    </article>
  )
}

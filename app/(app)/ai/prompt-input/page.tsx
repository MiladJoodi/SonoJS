import * as React from "react"

import { PromptInputDefault } from "@/registry/ai/prompt-input/prompt-input-01/prompt-input-01"





import { ExampleRule } from "@/components/blocks"
import { AiExample, ExampleDescription } from "@/components/ai"
import { buildAiExampleUsage } from "@/lib/ai-example-usage"
import { aiExampleExportName } from "@/lib/ai-example-page-sources"

import {
  DocsApiProps,
  DocsPageHeader,
} from "@/components/docs"
import { aiDocsMetadata } from "@/lib/seo"

export const metadata = aiDocsMetadata("prompt-input", "Prompt Input")

const exampleDefs = [
  {
    name: "prompt-input-01",
    title: "Default",
    description:
      "Collapsed prompt that expands on focus - model select, effort cycle, image attachments, and mic / send.",
  },
]

const previews = {
  "prompt-input-01": PromptInputDefault,
} as const

export default function PromptInputDocsPage() {
  return (
    <article className="w-full min-w-0 space-y-10">
      <DocsPageHeader
        title="Prompt Input"
        pathname="/ai/prompt-input"
        description={
          <p className="leading-relaxed text-muted-foreground">
            An AI prompt bar for chat interfaces - morphing expand, model and
            effort controls, image attachments, and voice input.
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
              name: "value / defaultValue",
              type: "string",
              defaultValue: '""',
              description: "Controlled or uncontrolled prompt text.",
            },
            {
              name: "onChange",
              type: "(value: string) => void",
              defaultValue: "-",
              description: "Fires when the textarea value changes.",
            },
            {
              name: "onSubmit",
              type: "(value, meta) => void",
              defaultValue: "-",
              description:
                "Fires on send with `{ model, effort, attachments }`.",
            },
            {
              name: "placeholder",
              type: "string",
              defaultValue: '"Ask anything"',
              description: "Collapsed and expanded placeholder copy.",
            },
            {
              name: "models",
              type: "string[]",
              defaultValue: "GPT / Opus / Gemini / …",
              description: "Model labels shown in the morphing select.",
            },
            {
              name: "efforts",
              type: "string[]",
              defaultValue: "Low / Medium / Max Effort",
              description: "Cycled effort levels next to the model control.",
            },
            {
              name: "maxAttachments",
              type: "number",
              defaultValue: "6",
              description: "Maximum image attachments allowed.",
            },
            {
              name: "className",
              type: "string",
              defaultValue: "-",
              description: "Optional class names on the outer wrapper.",
            },
          ]}
        />
      </section>
    </article>
  )
}

import * as React from "react"

import { PromptInput2Default } from "@/registry/ai/prompt-input-2/prompt-input-2-01/prompt-input-2-01"
import { PromptInput2Loading } from "@/registry/ai/prompt-input-2/prompt-input-2-02/prompt-input-2-02"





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
  "prompt-input-2",
  "Prompt Input 2"
)

const exampleDefs = [
  {
    name: "prompt-input-2-01",
    title: "Default",
    description:
      "Compose a prompt with quick actions, model select, and send / stop. Submitting briefly enters the loading state.",
    requires: ["button", "popover", "select"],
    npmRequires: ["lucide-react", "motion"],
  },
  {
    name: "prompt-input-2-02",
    title: "Loading",
    description:
      "`loading` swaps the send control for stop. Call `onStop` to cancel.",
    requires: ["button", "popover", "select"],
    npmRequires: ["lucide-react", "motion"],
  },
]

const previews = {
  "prompt-input-2-01": PromptInput2Default,
  "prompt-input-2-02": PromptInput2Loading,
} as const

export default function PromptInput2DocsPage() {
  return (
    <article className="w-full min-w-0 space-y-10">
      <DocsPageHeader
        title="Prompt Input 2"
        pathname="/ai/prompt-input-2"
        description={
          <p className="leading-relaxed text-muted-foreground">
            A prompt bar for composing agent requests with model selection and
            quick actions - auto-growing textarea, plus menu, and send / stop.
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
              name: "onValueChange",
              type: "(value: string) => void",
              defaultValue: "-",
              description: "Fires when the textarea value changes.",
            },
            {
              name: "models",
              type: "PromptModel[]",
              defaultValue: "[]",
              description: "Optional model options for the select.",
            },
            {
              name: "model / defaultModel",
              type: "string",
              defaultValue: "-",
              description: "Controlled or uncontrolled selected model value.",
            },
            {
              name: "onModelChange",
              type: "(model: string) => void",
              defaultValue: "-",
              description: "Fires when the selected model changes.",
            },
            {
              name: "actions",
              type: "PromptAction[]",
              defaultValue: "[]",
              description: "Quick actions shown in the plus popover.",
            },
            {
              name: "onAction",
              type: "(action: string) => void",
              defaultValue: "-",
              description: "Fires when a quick action is chosen.",
            },
            {
              name: "onSubmit",
              type: "(value: string, model?: string) => void",
              defaultValue: "-",
              description: "Fires on Enter (without Shift) or send click.",
            },
            {
              name: "loading",
              type: "boolean",
              defaultValue: "false",
              description: "Shows the stop control instead of send.",
            },
            {
              name: "onStop",
              type: "() => void",
              defaultValue: "-",
              description: "Called when the stop control is pressed.",
            },
            {
              name: "minRows / maxRows",
              type: "number",
              defaultValue: "2 / 8",
              description: "Auto-grow bounds for the textarea height.",
            },
            {
              name: "leadingAction",
              type: "ReactNode",
              defaultValue: "-",
              description: "Optional control rendered after the actions menu.",
            },
            {
              name: "className",
              type: "string",
              defaultValue: "-",
              description: "Optional class names on the form root.",
            },
          ]}
        />
      </section>
    </article>
  )
}

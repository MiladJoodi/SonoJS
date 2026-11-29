import * as React from "react"

import { ModelSelectorDefault } from "@/registry/ai/model-selector/model-selector-01/model-selector-01"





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
  "model-selector",
  "Model Selector"
)

const exampleDefs = [
  {
    name: "model-selector-01",
    title: "Default",
    description:
      "Searchable dialog of models grouped by provider, with chef and host logos.",
    requires: ["button"],
    npmRequires: ["lucide-react"],
  },
]

const previews = {
  "model-selector-01": ModelSelectorDefault,
} as const

export default function ModelSelectorDocsPage() {
  return (
    <article className="w-full min-w-0 space-y-10">
      <DocsPageHeader
        title="Model Selector"
        pathname="/ai/model-selector"
        description={
          <p className="leading-relaxed text-muted-foreground">
            A searchable dialog for picking an AI model - grouped by chef, with
            provider logos and a compact trigger.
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
              name: "ModelSelector",
              type: "Dialog props",
              description: "`open` / `onOpenChange` and other Dialog root props.",
            },
            {
              name: "ModelSelectorTrigger",
              type: "DialogTrigger props",
              description: "Usually `asChild` wrapping a Button.",
            },
            {
              name: "ModelSelectorContent",
              type: "DialogContent + title?",
              defaultValue: 'title="Model Selector"',
              description:
                "Dialog shell with Command inside. `title` is screen-reader only.",
            },
            {
              name: "ModelSelectorInput",
              type: "CommandInput props",
              description: "Search field for filtering models.",
            },
            {
              name: "ModelSelectorList / Group / Item / Empty",
              type: "Command* props",
              description: "List chrome - same API as Command.",
            },
            {
              name: "ModelSelectorLogo",
              type: '{ provider: string }',
              description:
                "12×12 logo from `models.dev/logos/{provider}.svg`.",
            },
            {
              name: "ModelSelectorLogoGroup",
              type: "div props",
              description: "Overlapping host provider logos.",
            },
            {
              name: "ModelSelectorName",
              type: "span props",
              description: "Truncated model label.",
            },
          ]}
        />
      </section>
    </article>
  )
}

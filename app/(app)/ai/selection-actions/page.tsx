import * as React from "react"

import { SelectionActionsDefault } from "@/registry/ai/selection-actions/selection-actions-01/selection-actions-01"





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
  "selection-actions",
  "Selection Actions"
)

const exampleDefs = [
  {
    name: "selection-actions-01",
    title: "Default",
    description:
      "Highlight a selection, then Explain / Improve / expand / custom prompt. Demo runs idle → thinking → result once per action.",
    npmRequires: ["lucide-react", "motion"],
  },
]

const previews = {
  "selection-actions-01": SelectionActionsDefault,
} as const

export default function SelectionActionsDocsPage() {
  return (
    <article className="w-full min-w-0 space-y-10">
      <DocsPageHeader
        title="Selection Actions"
        pathname="/ai/selection-actions"
        description={
          <p className="leading-relaxed text-muted-foreground">
            A contextual AI action bar that appears beneath selected text -
            explain, improve, shorten, fix grammar, or a custom edit.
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
              name: "leadingText",
              type: "string",
              defaultValue: "sample lead-in",
              description: "Text preceding the highlighted selection.",
            },
            {
              name: "selection",
              type: "string",
              defaultValue: "sample selection",
              description: "Highlighted text the actions operate on.",
            },
            {
              name: "result",
              type: "string",
              defaultValue: "sample result",
              description: "Replacement text after a successful action.",
            },
            {
              name: "className",
              type: "string",
              defaultValue: "-",
              description: "Merge classes on the root.",
            },
          ]}
        />
      </section>
    </article>
  )
}

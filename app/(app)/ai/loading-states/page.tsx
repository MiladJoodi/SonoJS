import * as React from "react"

import { LoadingStatesDrive } from "@/registry/ai/loading-states/loading-states-01/loading-states-01"
import { LoadingStatesDots } from "@/registry/ai/loading-states/loading-states-02/loading-states-02"
import { LoadingStatesOrbit } from "@/registry/ai/loading-states/loading-states-03/loading-states-03"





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
  "loading-states",
  "Loading States"
)

const exampleDefs = [
  {
    name: "loading-states-01",
    title: "Drive",
    description: 'Chevron pixel wave - `variant="drive"` (default).',
  },
  {
    name: "loading-states-02",
    title: "Dots",
    description: 'Same pattern with circular pixels - `variant="dots"`.',
  },
  {
    name: "loading-states-03",
    title: "Orbit",
    description: 'Perimeter chase around the center cell - `variant="orbit"`.',
  },
]

const previews = {
  "loading-states-01": LoadingStatesDrive,
  "loading-states-02": LoadingStatesDots,
  "loading-states-03": LoadingStatesOrbit,
} as const

export default function LoadingStatesDocsPage() {
  return (
    <article className="w-full min-w-0 space-y-10">
      <DocsPageHeader
        title="Loading States"
        pathname="/ai/loading-states"
        description={
          <p className="leading-relaxed text-muted-foreground">
            Animated loading states for waiting while an AI agent works - pixel
            grid, shimmer label, optional elapsed timer.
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
              name: "label",
              type: "string",
              defaultValue: '"Working"',
              description: "Work message (shimmer) announced to assistive tech.",
            },
            {
              name: "variant",
              type: '"drive" | "dots" | "orbit"',
              defaultValue: '"drive"',
              description: "Pixel grid animation treatment.",
            },
            {
              name: "showElapsed",
              type: "boolean",
              defaultValue: "true",
              description: "Show the elapsed duration beside the label.",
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

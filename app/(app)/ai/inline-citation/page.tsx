import * as React from "react"

import { InlineCitationDefault } from "@/registry/ai/inline-citation/inline-citation-01/inline-citation-01"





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
  "inline-citation",
  "Inline Citation"
)

const exampleDefs = [
  {
    name: "inline-citation-01",
    title: "Default",
    description:
      "Hover the citation pill to browse sources in a carousel with title, URL, and description.",
  },
]

const previews = {
  "inline-citation-01": InlineCitationDefault,
} as const

export default function InlineCitationDocsPage() {
  return (
    <article className="w-full min-w-0 space-y-10">
      <DocsPageHeader
        title="Inline Citation"
        pathname="/ai/inline-citation"
        description={
          <p className="leading-relaxed text-muted-foreground">
            Hoverable citations inline with text - a pill shows source hostnames,
            and the card carousels full titles, URLs, and quotes.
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
              name: "InlineCitationCardTrigger sources",
              type: "string[]",
              description:
                "Source URLs - first hostname is shown, plus `+N` when more exist.",
            },
            {
              name: "InlineCitationSource",
              type: "title? / url? / description?",
              description: "Source metadata inside a carousel slide.",
            },
            {
              name: "InlineCitationQuote",
              type: "blockquote props",
              description: "Optional quoted excerpt with a start-edge border.",
            },
            {
              name: "InlineCitationCarousel*",
              type: "Carousel wrappers",
              description:
                "Prev / next / index wired through a shared Embla API context.",
            },
          ]}
        />
      </section>
    </article>
  )
}

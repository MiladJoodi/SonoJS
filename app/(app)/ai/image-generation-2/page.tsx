import * as React from "react"

import { ImageGeneration2Default } from "@/registry/ai/image-generation-2/image-generation-2-01/image-generation-2-01"
import { ImageGeneration2Revealed } from "@/registry/ai/image-generation-2/image-generation-2-02/image-generation-2-02"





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
  "image-generation-2",
  "Image Generation 2"
)

const exampleDefs = [
  {
    name: "image-generation-2-01",
    title: "Default",
    description:
      "Self-paced grid split with a caption. Pass `src`; the photo reveals once when ready.",
    npmRequires: ["motion"],
  },
  {
    name: "image-generation-2-02",
    title: "Revealed",
    description:
      "Same orb without a caption and a shorter `estimatedDuration` so the settle reads faster.",
    npmRequires: ["motion"],
  },
]

const previews = {
  "image-generation-2-01": ImageGeneration2Default,
  "image-generation-2-02": ImageGeneration2Revealed,
} as const

export default function ImageGeneration2DocsPage() {
  return (
    <article className="w-full min-w-0 space-y-10">
      <DocsPageHeader
        title="Image Generation 2"
        pathname="/ai/image-generation-2"
        description={
          <p className="leading-relaxed text-muted-foreground">
            An animated loading state that reveals an AI-generated image when
            it is ready - canvas grid split, optional caption shimmer, then the
            photo.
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
              name: "src",
              type: "string | null",
              defaultValue: "-",
              description:
                "Image URL. Arrival finishes the reveal; omit while waiting.",
            },
            {
              name: "alt",
              type: "string",
              defaultValue: '""',
              description: "Accessible label on the canvas when set.",
            },
            {
              name: "progress",
              type: "number",
              defaultValue: "self-paced",
              description:
                "0–1 controlled progress. Omit to use `estimatedDuration`.",
            },
            {
              name: "aspect",
              type: "number",
              defaultValue: "1",
              description: "Width / height ratio for the frame.",
            },
            {
              name: "caption",
              type: "string",
              defaultValue: "-",
              description: "Shimmer status chip; fades out when revealed.",
            },
            {
              name: "estimatedDuration",
              type: "number",
              defaultValue: "6000",
              description: "Self-paced wait length in ms when `progress` is omitted.",
            },
            {
              name: "onRevealComplete",
              type: "() => void",
              defaultValue: "-",
              description: "Fires once when the photo settle finishes.",
            },
            {
              name: "onError",
              type: "() => void",
              defaultValue: "-",
              description: "Fires if the image fails to load (after CORS retry).",
            },
            {
              name: "className",
              type: "string",
              defaultValue: "-",
              description: "Merge classes on the root frame.",
            },
          ]}
        />
      </section>
    </article>
  )
}

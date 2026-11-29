import * as React from "react"

import { TranscriptionDefault } from "@/registry/ai/transcription/transcription-01/transcription-01"





import { ExampleRule } from "@/components/blocks"
import { AiExample, ExampleDescription } from "@/components/ai"
import { buildAiExampleUsage } from "@/lib/ai-example-usage"
import { aiExampleExportName } from "@/lib/ai-example-page-sources"

import {
  DocsApiProps,
  DocsPageHeader,
} from "@/components/docs"
import { aiDocsMetadata } from "@/lib/seo"

export const metadata = aiDocsMetadata("transcription", "Transcription")

const exampleDefs = [
  {
    name: "transcription-01",
    title: "Synced playback",
    description:
      "Play the audio and watch segments highlight by `currentTime`. Click a word to seek via `onSeek`.",
  },
]

const previews = {
  "transcription-01": TranscriptionDefault,
} as const

export default function TranscriptionDocsPage() {
  return (
    <article className="w-full min-w-0 space-y-10">
      <DocsPageHeader
        title="Transcription"
        pathname="/ai/transcription"
        description={
          <p className="leading-relaxed text-muted-foreground">
            Interactive, time-synced transcript segments with click-to-seek -
            render-props root plus styled segment buttons.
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
              name: "segments",
              type: "TranscriptionSegment[]",
              description:
                "Timed text segments (`text`, `startSecond`, `endSecond`). Empty text is filtered out.",
            },
            {
              name: "currentTime",
              type: "number",
              defaultValue: "0",
              description: "Playback position in seconds (controlled).",
            },
            {
              name: "onSeek",
              type: "(time: number) => void",
              description:
                "Called when a segment is clicked (seek to `startSecond`). Enables pointer styling.",
            },
            {
              name: "children",
              type: "(segment, index) => ReactNode",
              description:
                "Render prop for each non-empty segment - typically `TranscriptionSegment`.",
            },
          ]}
        />
      </section>
    </article>
  )
}

import * as React from "react"

import { VoiceSelectorDefault } from "@/registry/ai/voice-selector/voice-selector-01/voice-selector-01"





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
  "voice-selector",
  "Voice Selector"
)

const exampleDefs = [
  {
    name: "voice-selector-01",
    title: "Default",
    description:
      "Searchable dialog of AI voices with preview playback, accent, age, and gender metadata.",
    requires: ["button", "dialog", "command", "spinner"],
    npmRequires: ["lucide-react"],
  },
]

const previews = {
  "voice-selector-01": VoiceSelectorDefault,
} as const

export default function VoiceSelectorDocsPage() {
  return (
    <article className="w-full min-w-0 space-y-10">
      <DocsPageHeader
        title="Voice Selector"
        pathname="/ai/voice-selector"
        description={
          <p className="leading-relaxed text-muted-foreground">
            A searchable dialog for picking an AI voice - preview playback,
            accent / age / gender metadata, and a compact trigger.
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
              name: "value / defaultValue / onValueChange",
              type: "string",
              description: "Selected voice ID (controlled or uncontrolled).",
            },
            {
              name: "open / onOpenChange",
              type: "boolean",
              description: "Dialog open state.",
            },
            {
              name: "VoiceSelectorPreview",
              type: "playing? / loading? / onPlay?",
              description: "Play / pause / spinner control for audio previews.",
            },
            {
              name: "VoiceSelectorGender",
              type: "value?: male | female | …",
              description: "Gender icon (or custom children).",
            },
            {
              name: "VoiceSelectorAccent",
              type: "value?: american | british | …",
              description: "Accent flag emoji (or custom children).",
            },
            {
              name: "useVoiceSelector()",
              type: "hook",
              description:
                "Context: `value`, `setValue`, `open`, `setOpen` inside the tree.",
            },
          ]}
        />
      </section>
    </article>
  )
}

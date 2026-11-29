import * as React from "react"

import { VoiceAiOrbListening } from "@/registry/ai/voice-ai-orb/voice-ai-orb-01/voice-ai-orb-01"
import { VoiceAiOrbReasoning } from "@/registry/ai/voice-ai-orb/voice-ai-orb-02/voice-ai-orb-02"
import { VoiceAiOrbSpeaking } from "@/registry/ai/voice-ai-orb/voice-ai-orb-03/voice-ai-orb-03"





import { ExampleRule } from "@/components/blocks"
import { AiExample, ExampleDescription } from "@/components/ai"
import { buildAiExampleUsage } from "@/lib/ai-example-usage"
import { aiExampleExportName } from "@/lib/ai-example-page-sources"

import {
  DocsApiProps,
  DocsPageHeader,
} from "@/components/docs"
import { aiDocsMetadata } from "@/lib/seo"

export const metadata = aiDocsMetadata("voice-ai-orb", "Voice AI Orb")

const exampleDefs = [
  {
    name: "voice-ai-orb-01",
    title: "Listening",
    description:
      "Mic-active idle. Use the control bar or pass `defaultState`.",
    npmRequires: ["lucide-react"],
  },
  {
    name: "voice-ai-orb-02",
    title: "Reasoning",
    description:
      'Thinking state with a spin ring - `defaultState="reasoning"`.',
    npmRequires: ["lucide-react"],
  },
  {
    name: "voice-ai-orb-03",
    title: "Speaking",
    description:
      'TTS playback - larger core + taller EQ bars via `defaultState="speaking"`.',
    npmRequires: ["lucide-react"],
  },
]

const previews = {
  "voice-ai-orb-01": VoiceAiOrbListening,
  "voice-ai-orb-02": VoiceAiOrbReasoning,
  "voice-ai-orb-03": VoiceAiOrbSpeaking,
} as const

export default function VoiceAiOrbDocsPage() {
  return (
    <article className="w-full min-w-0 space-y-10">
      <DocsPageHeader
        title="Voice AI Orb"
        pathname="/ai/voice-ai-orb"
        description={
          <p className="leading-relaxed text-muted-foreground">
            A voice-agent status orb for listening, reasoning, and speaking -
            with EQ bars, mute, and a short transcript.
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
              name: "state",
              type: '"listening" | "reasoning" | "speaking"',
              defaultValue: "uncontrolled",
              description: "Controlled voice state. Omit for internal control bar.",
            },
            {
              name: "defaultState",
              type: "VoiceAiOrbState",
              defaultValue: '"listening"',
              description: "Initial state when uncontrolled.",
            },
            {
              name: "muted",
              type: "boolean",
              defaultValue: "uncontrolled",
              description: "Controlled mute. Collapses EQ bars when true.",
            },
            {
              name: "transcript",
              type: "string",
              defaultValue: "sample audit question",
              description: "Quoted line under the status label.",
            },
            {
              name: "showControls",
              type: "boolean",
              defaultValue: "true",
              description: "Listen / Reason / Speak / mute control bar.",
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

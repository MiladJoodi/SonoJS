import * as React from "react"

import { ThinkingOrbsWorking } from "@/registry/ai/thinking-orbs/thinking-orbs-01/thinking-orbs-01"
import { ThinkingOrbsWeaving } from "@/registry/ai/thinking-orbs/thinking-orbs-02/thinking-orbs-02"
import { ThinkingOrbsSearching } from "@/registry/ai/thinking-orbs/thinking-orbs-03/thinking-orbs-03"
import { ThinkingOrbsConnecting } from "@/registry/ai/thinking-orbs/thinking-orbs-04/thinking-orbs-04"





import { ExampleRule } from "@/components/blocks"
import { AiExample, ExampleDescription } from "@/components/ai"
import { buildAiExampleUsage } from "@/lib/ai-example-usage"
import { aiExampleExportName } from "@/lib/ai-example-page-sources"

import {
  DocsApiProps,
  DocsPageHeader,
} from "@/components/docs"
import { aiDocsMetadata } from "@/lib/seo"

export const metadata = aiDocsMetadata("thinking-orbs", "Thinking Orbs")

const exampleDefs = [
  {
    name: "thinking-orbs-01",
    title: "Working",
    description: 'Particles on tilted orbits - `state="working"`.',
  },
  {
    name: "thinking-orbs-02",
    title: "Weaving",
    description: 'Three strands plait around the sphere - `state="weaving"`.',
  },
  {
    name: "thinking-orbs-03",
    title: "Searching",
    description: 'Scan meridian over a dotted globe - `state="searching"`.',
  },
  {
    name: "thinking-orbs-04",
    title: "Connecting",
    description:
      'Constellation wires itself with packets on the edges - `state="connecting"`.',
  },
]

const previews = {
  "thinking-orbs-01": ThinkingOrbsWorking,
  "thinking-orbs-02": ThinkingOrbsWeaving,
  "thinking-orbs-03": ThinkingOrbsSearching,
  "thinking-orbs-04": ThinkingOrbsConnecting,
} as const

export default function ThinkingOrbsDocsPage() {
  return (
    <article className="w-full min-w-0 space-y-10">
      <DocsPageHeader
        title="Thinking Orbs"
        pathname="/ai/thinking-orbs"
        description={
          <p className="leading-relaxed text-muted-foreground">
            Animated orb states that visualize an AI agent&apos;s work -
            canvas particle modes for working, searching, weaving, and more.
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
                <AiExample
                  name={item.name}
                  title={item.name}
                  usage={usage}
                  previewSize="compact"
                >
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
              type: "OrbState",
              defaultValue: '"working"',
              description:
                "working · searching · solving · listening · connecting · weaving · composing · breathing · shaping",
            },
            {
              name: "size",
              type: "64 | 20",
              defaultValue: "64",
              description: "Tuned size presets (not a simple scale factor).",
            },
            {
              name: "theme",
              type: '"auto" | "dark" | "light"',
              defaultValue: '"auto"',
              description: "Ink palette; auto follows host dark/light.",
            },
            {
              name: "speed",
              type: "number",
              defaultValue: "1",
              description: "Speed multiplier on the preset base speed.",
            },
            {
              name: "paused",
              type: "boolean",
              defaultValue: "false",
              description: "Freeze on the current frame.",
            },
            {
              name: "aria-label",
              type: "string",
              defaultValue: "derived",
              description: "Accessible label; defaults per state.",
            },
          ]}
        />
      </section>
    </article>
  )
}

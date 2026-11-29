import * as React from "react"

import { ReasoningTextCascade } from "@/registry/ai/reasoning-text/reasoning-text-01/reasoning-text-01"
import { ReasoningTextSwap } from "@/registry/ai/reasoning-text/reasoning-text-02/reasoning-text-02"
import { ReasoningTextScramble } from "@/registry/ai/reasoning-text/reasoning-text-03/reasoning-text-03"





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
  "reasoning-text",
  "Reasoning Text"
)

const exampleDefs = [
  {
    name: "reasoning-text-01",
    title: "Cascade",
    description:
      'Per-character spring enter/exit - `variant="cascade"` (default).',
    npmRequires: ["motion"],
  },
  {
    name: "reasoning-text-02",
    title: "Swap",
    description: 'Whole-phrase fade/slide - `variant="swap"`.',
    npmRequires: ["motion"],
  },
  {
    name: "reasoning-text-03",
    title: "Scramble",
    description: 'Mono glyph decode into the next phrase - `variant="scramble"`.',
    npmRequires: ["motion"],
  },
]

const previews = {
  "reasoning-text-01": ReasoningTextCascade,
  "reasoning-text-02": ReasoningTextSwap,
  "reasoning-text-03": ReasoningTextScramble,
} as const

export default function ReasoningTextDocsPage() {
  return (
    <article className="w-full min-w-0 space-y-10">
      <DocsPageHeader
        title="Reasoning Text"
        pathname="/ai/reasoning-text"
        description={
          <p className="leading-relaxed text-muted-foreground">
            Animated status text for showing that an AI agent is thinking and
            working - ASCII loader plus shimmering phrase cycles.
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
              name: "phrases",
              type: "string[]",
              defaultValue: "Thinking / Reading…",
              description: "Phrases cycled while the agent works.",
            },
            {
              name: "variant",
              type: '"cascade" | "swap" | "scramble"',
              defaultValue: '"cascade"',
              description: "Animation when the active phrase changes.",
            },
            {
              name: "interval",
              type: "number",
              defaultValue: "1800",
              description: "Milliseconds each phrase remains visible.",
            },
            {
              name: "shimmerDuration",
              type: "number",
              defaultValue: "2",
              description: "Seconds for one shimmer pass.",
            },
            {
              name: "indicator",
              type: "ReactNode",
              defaultValue: "ascii-line Loader",
              description: "Optional leading visual instead of the default loader.",
            },
            {
              name: "className",
              type: "string",
              defaultValue: "-",
              description: "Merge classes on the status root.",
            },
          ]}
        />
      </section>
    </article>
  )
}

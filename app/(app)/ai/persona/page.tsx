import * as React from "react"

import { PersonaDefault } from "@/registry/ai/persona/persona-01/persona-01"
import { PersonaVariants } from "@/registry/ai/persona/persona-02/persona-02"





import { ExampleRule } from "@/components/blocks"
import { AiExample, ExampleDescription } from "@/components/ai"
import { buildAiExampleUsage } from "@/lib/ai-example-usage"
import { aiExampleExportName } from "@/lib/ai-example-page-sources"

import {
  DocsApiProps,
  DocsPageHeader,
} from "@/components/docs"
import { aiDocsMetadata } from "@/lib/seo"

export const metadata = aiDocsMetadata("persona", "Persona")

const exampleDefs = [
  {
    name: "persona-01",
    title: "States",
    description:
      "Drive `state` between idle, listening, thinking, speaking, and asleep.",
    requires: ["button", "button-group", "tooltip"],
    npmRequires: ["lucide-react", "@rive-app/react-webgl2"],
  },
  {
    name: "persona-02",
    title: "Variants",
    description:
      "`variant` picks the Rive visual: obsidian, command, glint, halo, mana, or opal.",
    npmRequires: ["@rive-app/react-webgl2"],
  },
]

const previews = {
  "persona-01": PersonaDefault,
  "persona-02": PersonaVariants,
} as const

export default function PersonaDocsPage() {
  return (
    <article className="w-full min-w-0 space-y-10">
      <DocsPageHeader
        title="Persona"
        pathname="/ai/persona"
        description={
          <p className="leading-relaxed text-muted-foreground">
            An animated AI visual powered by Rive WebGL2 - idle, listening,
            thinking, speaking, and asleep, with multiple look variants.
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
              type: '"idle" | "listening" | "thinking" | "speaking" | "asleep"',
              defaultValue: '"idle"',
              description: "Conversational state for the Rive state machine.",
            },
            {
              name: "variant",
              type: '"obsidian" | "command" | "glint" | "halo" | "mana" | "opal"',
              defaultValue: '"obsidian"',
              description: "Which Rive asset / look to load.",
            },
            {
              name: "className",
              type: "string",
              description: "Size and layout on the canvas (default `size-16`).",
            },
            {
              name: "onLoad / onReady / onPlay / onPause / onStop",
              type: "callbacks",
              description: "Rive lifecycle hooks.",
            },
          ]}
        />
      </section>
    </article>
  )
}

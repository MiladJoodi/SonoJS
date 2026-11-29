import * as React from "react"

import { FluidOrbDefault } from "@/registry/ai/fluid-orb/fluid-orb-01/fluid-orb-01"
import { FluidOrbColor } from "@/registry/ai/fluid-orb/fluid-orb-02/fluid-orb-02"
import { FluidOrbSize } from "@/registry/ai/fluid-orb/fluid-orb-03/fluid-orb-03"





import { ExampleRule } from "@/components/blocks"
import { AiExample, ExampleDescription } from "@/components/ai"
import { buildAiExampleUsage } from "@/lib/ai-example-usage"
import { aiExampleExportName } from "@/lib/ai-example-page-sources"

import {
  DocsApiProps,
  DocsPageHeader,
} from "@/components/docs"
import { aiDocsMetadata } from "@/lib/seo"

export const metadata = aiDocsMetadata("fluid-orb", "Fluid AI Orb")

const exampleDefs = [
  {
    name: "fluid-orb-01",
    title: "Basic",
    description:
      "A WebGL fluid orb for AI idle and thinking states. Respects `prefers-reduced-motion`.",
  },
  {
    name: "fluid-orb-02",
    title: "Color",
    description: "Tint the fluid with any hex via the `color` prop.",
  },
  {
    name: "fluid-orb-03",
    title: "Size",
    description: "Set the diameter in pixels with `size` (default `240`).",
  },
]

const previews = {
  "fluid-orb-01": FluidOrbDefault,
  "fluid-orb-02": FluidOrbColor,
  "fluid-orb-03": FluidOrbSize,
} as const

export default function FluidOrbDocsPage() {
  return (
    <article className="w-full min-w-0 space-y-10">
      <DocsPageHeader
        title="Fluid AI Orb"
        pathname="/ai/fluid-orb"
        description={
          <p className="leading-relaxed text-muted-foreground">
            A circular WebGL fluid for AI idle and thinking states. Pass{" "}
            <code className="rounded-md border border-border/70 bg-muted/50 px-1 py-0.5 font-mono text-[0.9em]">
              size
            </code>{" "}
            and{" "}
            <code className="rounded-md border border-border/70 bg-muted/50 px-1 py-0.5 font-mono text-[0.9em]">
              color
            </code>{" "}
            to match your brand.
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
              name: "size",
              type: "number",
              defaultValue: "240",
              description: "Orb diameter in CSS pixels.",
            },
            {
              name: "color",
              type: "string",
              defaultValue: '"#1A73F2"',
              description: "Hex tint mixed into the fluid shader.",
            },
            {
              name: "className",
              type: "string",
              defaultValue: "-",
              description: "Merge classes on the rounded wrapper.",
            },
            {
              name: "…div props",
              type: 'React.ComponentProps<"div">',
              defaultValue: "-",
              description: "Pass-through props for the wrapper.",
            },
          ]}
        />
      </section>
    </article>
  )
}

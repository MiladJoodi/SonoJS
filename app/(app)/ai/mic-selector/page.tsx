import * as React from "react"

import { MicSelectorDefault } from "@/registry/ai/mic-selector/mic-selector-01/mic-selector-01"





import { ExampleRule } from "@/components/blocks"
import { AiExample, ExampleDescription } from "@/components/ai"
import { buildAiExampleUsage } from "@/lib/ai-example-usage"
import { aiExampleExportName } from "@/lib/ai-example-page-sources"

import {
  DocsApiProps,
  DocsPageHeader,
} from "@/components/docs"
import { aiDocsMetadata } from "@/lib/seo"

export const metadata = aiDocsMetadata("mic-selector", "Mic Selector")

const exampleDefs = [
  {
    name: "mic-selector-01",
    title: "Default",
    description:
      "Popover list of audio inputs. Opening requests mic permission so device names resolve.",
    requires: ["button", "command", "popover"],
    npmRequires: ["lucide-react"],
  },
]

const previews = {
  "mic-selector-01": MicSelectorDefault,
} as const

export default function MicSelectorDocsPage() {
  return (
    <article className="w-full min-w-0 space-y-10">
      <DocsPageHeader
        title="Mic Selector"
        pathname="/ai/mic-selector"
        description={
          <p className="leading-relaxed text-muted-foreground">
            A searchable popover for picking an audio input - permission-aware
            labels, live device updates, and width-matched content.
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
              name: "value / defaultValue",
              type: "string",
              description: "Selected device ID (controlled or uncontrolled).",
            },
            {
              name: "onValueChange",
              type: "(deviceId?: string) => void",
              description: "Fires when the selected microphone changes.",
            },
            {
              name: "open / onOpenChange",
              type: "boolean / (open: boolean) => void",
              description:
                "Popover open state. Opening without permission requests mic access.",
            },
            {
              name: "MicSelectorList children",
              type: "(devices: MediaDeviceInfo[]) => ReactNode",
              description: "Render prop with the current audioinput devices.",
            },
            {
              name: "MicSelectorLabel device",
              type: "MediaDeviceInfo",
              description:
                "Splits hardware IDs like `(1a2b:3c4d)` into muted suffix text.",
            },
            {
              name: "useAudioDevices()",
              type: "hook",
              description:
                "Standalone hook: `devices`, `loading`, `error`, `hasPermission`, `loadDevices`.",
            },
          ]}
        />
      </section>
    </article>
  )
}

import * as React from "react"

import { ImageGenerationGenerating } from "@/registry/ai/image-generation/image-generation-01/image-generation-01"
import { ImageGenerationComplete } from "@/registry/ai/image-generation/image-generation-02/image-generation-02"
import { ImageGenerationError } from "@/registry/ai/image-generation/image-generation-03/image-generation-03"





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
  "image-generation",
  "Image Generation"
)

const exampleDefs = [
  {
    name: "image-generation-01",
    title: "Generating",
    description:
      "Demo runs `generating` → `refining` → `complete` once. Pass media as `children`; it reveals when status reaches `complete`.",
    npmRequires: ["lucide-react", "motion"],
  },
  {
    name: "image-generation-02",
    title: "Complete",
    description:
      'Set `status="complete"` to reveal the image and clear the dither field.',
    npmRequires: ["lucide-react", "motion"],
  },
  {
    name: "image-generation-03",
    title: "Error",
    description: "Failed state with optional `onRetry`.",
    npmRequires: ["lucide-react", "motion"],
  },
]

const previews = {
  "image-generation-01": ImageGenerationGenerating,
  "image-generation-02": ImageGenerationComplete,
  "image-generation-03": ImageGenerationError,
} as const

export default function ImageGenerationDocsPage() {
  return (
    <article className="w-full min-w-0 space-y-10">
      <DocsPageHeader
        title="Image Generation"
        pathname="/ai/image-generation"
        description={
          <p className="leading-relaxed text-muted-foreground">
            An image-generation state with dither progress and a completed
            result. Pass the finished media as{" "}
            <code className="rounded-md border border-border/70 bg-muted/50 px-1 py-0.5 font-mono text-[0.9em]">
              children
            </code>{" "}
            (img, Next Image, video, or a custom preview).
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
              name: "children",
              type: "ReactNode",
              defaultValue: "-",
              description:
                "Completed media (img / Next Image / canvas / video / custom).",
            },
            {
              name: "status",
              type: "ImageGenerationStatus",
              defaultValue: '"generating"',
              description:
                "`queued` | `generating` | `refining` | `complete` | `error`.",
            },
            {
              name: "prompt",
              type: "string",
              defaultValue: "-",
              description: "Shown under the status line in quotes.",
            },
            {
              name: "resolution",
              type: "string",
              defaultValue: '"1024 × 1024"',
              description: "Badge in the media corner. Pass empty to hide.",
            },
            {
              name: "aspectRatio",
              type: 'CSSProperties["aspectRatio"]',
              defaultValue: '"1 / 1"',
              description: "Reserved frame size before media loads.",
            },
            {
              name: "size",
              type: '"compact" | "fluid"',
              defaultValue: '"compact"',
              description: "`compact` caps width at `max-w-52`.",
            },
            {
              name: "interactive",
              type: "boolean",
              defaultValue: "true",
              description:
                "Dither cluster follows fine-pointer movement when hover-capable.",
            },
            {
              name: "showStatus",
              type: "boolean",
              defaultValue: "true",
              description: "Toggle the status row under the frame.",
            },
            {
              name: "onRetry",
              type: "() => void",
              defaultValue: "-",
              description: "Shows Try again when `status` is `error`.",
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

import * as React from "react"

import { AttachmentDefault } from "@/registry/ai/attachment/attachment-01/attachment-01"
import { AttachmentStates } from "@/registry/ai/attachment/attachment-02/attachment-02"
import { AttachmentSizes } from "@/registry/ai/attachment/attachment-03/attachment-03"
import { AttachmentGroupExample } from "@/registry/ai/attachment/attachment-04/attachment-04"





import { ExampleRule } from "@/components/blocks"
import { AiExample, ExampleDescription } from "@/components/ai"
import { buildAiExampleUsage } from "@/lib/ai-example-usage"
import { aiExampleExportName } from "@/lib/ai-example-page-sources"

import {
  DocsApiProps, DocsPageHeader } from "@/components/docs"
import { aiDocsMetadata } from "@/lib/seo"

export const metadata = aiDocsMetadata("attachment", "Attachment")

const exampleDefs = [
  {
    name: "attachment-01",
    title: "Default",
    description: "File card with media, title, description, and actions.",
  },
  {
    name: "attachment-02",
    title: "States",
    description: "Uploading, error, and complete states for attachments.",
  },
  {
    name: "attachment-03",
    title: "Sizes",
    description: "Compact and larger attachment layouts.",
  },
  {
    name: "attachment-04",
    title: "Group",
    description: "Stack multiple attachments in one list.",
  },
]

const previews = {
  "attachment-01": AttachmentDefault,
  "attachment-02": AttachmentStates,
  "attachment-03": AttachmentSizes,
  "attachment-04": AttachmentGroupExample,
} as const

export default function AttachmentDocsPage() {
  return (
    <article className="w-full min-w-0 space-y-10">
      <DocsPageHeader
        title="Attachment"
        pathname="/ai/attachment"
        description={
          <p className="leading-relaxed text-muted-foreground">
            File and media attachment cards - sizes, upload states, image
            media, and action buttons.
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
              type: '"idle" | "uploading" | "processing" | "error" | "done"',
              defaultValue: '"done"',
              description: "Upload / processing visual state on Attachment.",
            },
            {
              name: "size",
              type: '"default" | "sm" | "xs"',
              defaultValue: '"default"',
              description: "Control density and padding.",
            },
            {
              name: "orientation",
              type: '"horizontal" | "vertical"',
              defaultValue: '"horizontal"',
              description: "Layout direction (vertical suits image thumbnails).",
            },
            {
              name: "variant",
              type: '"icon" | "image"',
              defaultValue: '"icon"',
              description: "On AttachmentMedia - icon tile or image fill.",
            },
          ]}
        />
      </section>
    </article>
  )
}
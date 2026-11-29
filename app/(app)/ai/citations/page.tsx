import * as React from "react"

import { CitationsDefault } from "@/registry/ai/citations/citations-01/citations-01"
import { CitationsStack } from "@/registry/ai/citations/citations-02/citations-02"





import { ExampleRule } from "@/components/blocks"
import { AiExample, ExampleDescription } from "@/components/ai"
import { buildAiExampleUsage } from "@/lib/ai-example-usage"
import { aiExampleExportName } from "@/lib/ai-example-page-sources"

import {
  DocsApiProps,
  DocsPageHeader,
} from "@/components/docs"
import { aiDocsMetadata } from "@/lib/seo"

export const metadata = aiDocsMetadata("citations", "Citations")

const exampleDefs = [
  {
    name: "citations-01",
    title: "Inline + disclosure",
    description:
      "Superscript `Citation` markers jump into a live `Sources` list with local favicons. Replay remounts.",
    requires: ["agent-disclosure"],
    npmRequires: ["lucide-react", "motion"],
  },
  {
    name: "citations-02",
    title: "Stack + list",
    description:
      "`CitationStack` overlapping marks plus `CitationList` - same pattern under a streaming reply.",
    requires: ["agent-disclosure"],
    npmRequires: ["lucide-react", "motion"],
  },
]

const previews = {
  "citations-01": CitationsDefault,
  "citations-02": CitationsStack,
} as const

export default function CitationsDocsPage() {
  return (
    <article className="w-full min-w-0 space-y-10">
      <DocsPageHeader
        title="Citations"
        pathname="/ai/citations"
        description={
          <p className="leading-relaxed text-muted-foreground">
            Collapsible citations for linked sources in AI responses -
            inline markers, favicon stacks, and an animated source list.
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
              name: "citations",
              type: "CitationItem[]",
              defaultValue: "-",
              description:
                "Source rows with id, title, optional domain/url, and local `icon`.",
            },
            {
              name: "icon",
              type: "string",
              defaultValue: "-",
              description:
                "Bundled favicon URL on each item (use `citationIcons` or your own asset).",
            },
            {
              name: "title",
              type: "ReactNode",
              defaultValue: '"Sources"',
              description: "Disclosure trigger label.",
            },
            {
              name: "open / defaultOpen",
              type: "boolean",
              defaultValue: "false",
              description: "Controlled or uncontrolled open state.",
            },
            {
              name: "idPrefix",
              type: "string",
              defaultValue: "auto",
              description:
                "Shared prefix for `Citation` anchors and list row ids.",
            },
            {
              name: "Citation index / citationId",
              type: "number / string",
              defaultValue: "-",
              description: "Inline superscript link into the list.",
            },
            {
              name: "CitationStack limit",
              type: "number",
              defaultValue: "3",
              description: "Max favicons in the overlapping stack.",
            },
            {
              name: "className",
              type: "string",
              defaultValue: "-",
              description: "Optional class names on the root.",
            },
          ]}
        />
      </section>
    </article>
  )
}

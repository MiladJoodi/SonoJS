import * as React from "react"

import { TraceDefault } from "@/registry/ai/trace/trace-01/trace-01"
import { TraceStatus } from "@/registry/ai/trace/trace-02/trace-02"
import { TraceDescriptionExample } from "@/registry/ai/trace/trace-03/trace-03"
import { TraceCollapsibleExample } from "@/registry/ai/trace/trace-04/trace-04"
import { TraceOpen } from "@/registry/ai/trace/trace-05/trace-05"
import { TraceLink } from "@/registry/ai/trace/trace-06/trace-06"
import { TraceGroup } from "@/registry/ai/trace/trace-07/trace-07"
import { TraceSources } from "@/registry/ai/trace/trace-08/trace-08"





import { ExampleRule } from "@/components/blocks"
import { AiExample, ExampleDescription } from "@/components/ai"
import {
  ComponentSource,
  DocsApiProps,
  DocsPageHeader,
} from "@/components/docs"
import { buildAiExampleUsage } from "@/lib/ai-example-usage"
import { aiExampleExportName } from "@/lib/ai-example-page-sources"

import { aiDocsMetadata } from "@/lib/seo"

export const metadata = aiDocsMetadata("trace", "Trace")

const exampleDefs = [
  {
    name: "trace-01",
    title: "Basic",
    description:
      "A `TraceLine` with an icon and title - plain text when nothing expands.",
    npmRequires: ["lucide-react"],
  },
  {
    name: "trace-02",
    title: "Status",
    description:
      'Set `status` to `running`, `error`, or `pending` (omit for finished work).',
    npmRequires: ["lucide-react"],
  },
  {
    name: "trace-03",
    title: "Description",
    description:
      "Put a duration, diff, or count in `TraceDescription` after the title.",
    npmRequires: ["lucide-react"],
  },
  {
    name: "trace-04",
    title: "Collapsible",
    description:
      "Wrap the line in `TraceCollapsible` to reveal detail under the row.",
    requires: ["code-block"],
    npmRequires: ["lucide-react"],
  },
  {
    name: "trace-05",
    title: "Open State",
    description:
      "Control expansion with `open` / `onOpenChange`, or start open with `defaultOpen`.",
    requires: ["code-block"],
    npmRequires: ["lucide-react"],
  },
  {
    name: "trace-06",
    title: "Link",
    description:
      "Wrap a `TraceLine` in an anchor; add an arrow icon and sr-only new-tab note.",
    npmRequires: ["lucide-react"],
  },
  {
    name: "trace-07",
    title: "Group",
    description: "Stack related steps in one `Trace` list.",
    npmRequires: ["lucide-react"],
  },
  {
    name: "trace-08",
    title: "Sources",
    description:
      "A collapsible summary whose detail is a nested `Trace` of link rows.",
    npmRequires: ["lucide-react"],
  },
]

const compositionSource = `Trace
└── TraceLine
    ├── TraceIcon
    ├── TraceTitle
    ├── TraceDescription
    └── TraceIcon

Trace
└── TraceCollapsible
    ├── TraceCollapsibleTrigger
    │   └── TraceLine
    └── TraceCollapsibleContent`

const directionSource = `// Logical layout: start/end padding, border-s, ms/me, text-start.
// Chevron uses icon-dir so it flips correctly in RTL.
<Trace>
  <TraceCollapsible>
    <TraceCollapsibleTrigger>
      <TraceLine>…</TraceLine>
    </TraceCollapsibleTrigger>
    <TraceCollapsibleContent>Detail</TraceCollapsibleContent>
  </TraceCollapsible>
</Trace>`

const previews = {
  "trace-01": TraceDefault,
  "trace-02": TraceStatus,
  "trace-03": TraceDescriptionExample,
  "trace-04": TraceCollapsibleExample,
  "trace-05": TraceOpen,
  "trace-06": TraceLink,
  "trace-07": TraceGroup,
  "trace-08": TraceSources,
} as const

export default function TraceDocsPage() {
  return (
    <article className="w-full min-w-0 space-y-10">
      <DocsPageHeader
        title="Trace"
        pathname="/ai/trace"
        description={
          <p className="leading-relaxed text-muted-foreground">
            Rows for agent steps - reasoning, tool calls, sources, and plans.
            Each line shares the same shape; wrap it in a collapsible, link, or
            overlay trigger to add behavior. Use Message for replies and Marker
            for notes between turns. Layout uses logical properties so nested
            borders and chevrons stay correct in RTL.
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
        <h2 className="text-h3">Composition</h2>
        <ComponentSource
          title="structure"
          lang="tsx"
          code={compositionSource}
        />
      </section>

      <section className="space-y-3">
        <h2 className="text-h3">Direction</h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Expand detail uses a start-edge border and start padding. The
          collapsible chevron is marked{" "}
          <code className="rounded-md border border-border/70 bg-muted/50 px-1 py-0.5 font-mono text-[0.9em]">
            icon-dir
          </code>{" "}
          so it mirrors in RTL.
        </p>
        <ComponentSource
          title="direction.tsx"
          lang="tsx"
          code={directionSource}
        />
      </section>

      <section className="space-y-3">
        <h2 className="text-h3">Props</h2>
        <DocsApiProps
          rows={[
            {
              name: "status",
              type: '"running" | "error" | "pending"',
              defaultValue: "-",
              description:
                "On `TraceLine` - running shimmer, error color, or pending opacity. Omit when the step is done.",
            },
            {
              name: "open",
              type: "boolean",
              defaultValue: "-",
              description:
                "On `TraceCollapsible` - controlled open state (pair with `onOpenChange`).",
            },
            {
              name: "defaultOpen",
              type: "boolean",
              defaultValue: "false",
              description: "On `TraceCollapsible` - start expanded.",
            },
            {
              name: "onOpenChange",
              type: "(open: boolean) => void",
              defaultValue: "-",
              description: "On `TraceCollapsible` - called when open changes.",
            },
          ]}
        />
      </section>
    </article>
  )
}
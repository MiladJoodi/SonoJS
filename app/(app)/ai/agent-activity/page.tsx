import * as React from "react"

import { AgentActivitySteps } from "@/registry/ai/agent-activity/agent-activity-01/agent-activity-01"
import { AgentActivitySearch } from "@/registry/ai/agent-activity/agent-activity-02/agent-activity-02"
import { AgentActivityTools } from "@/registry/ai/agent-activity/agent-activity-03/agent-activity-03"
import { AgentActivityComplete } from "@/registry/ai/agent-activity/agent-activity-04/agent-activity-04"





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
  "agent-activity",
  "Agent Activity"
)

const exampleDefs = [
  {
    name: "agent-activity-01",
    title: "Steps",
    description:
      "Streams `type: \"step\"` rows while `status=\"working\"`. Replay remounts the cycle.",
    requires: ["agent-disclosure"],
    npmRequires: ["lucide-react", "motion"],
  },
  {
    name: "agent-activity-02",
    title: "Search",
    description:
      "Web search query with result rows and a `moreCount` footer. Replay remounts.",
    requires: ["agent-disclosure"],
    npmRequires: ["lucide-react", "motion"],
  },
  {
    name: "agent-activity-03",
    title: "Tools",
    description:
      "Read / edit / run tool rows with optional +/- line counts. Replay remounts.",
    requires: ["agent-disclosure"],
    npmRequires: ["lucide-react", "motion"],
  },
  {
    name: "agent-activity-04",
    title: "Complete",
    description:
      '`status="complete"` collapses by default - click the summary to expand.',
    requires: ["agent-disclosure"],
    npmRequires: ["lucide-react", "motion"],
  },
]

const previews = {
  "agent-activity-01": AgentActivitySteps,
  "agent-activity-02": AgentActivitySearch,
  "agent-activity-03": AgentActivityTools,
  "agent-activity-04": AgentActivityComplete,
} as const

export default function AgentActivityDocsPage() {
  return (
    <article className="w-full min-w-0 space-y-10">
      <DocsPageHeader
        title="Agent Activity"
        pathname="/ai/agent-activity"
        description={
          <p className="leading-relaxed text-muted-foreground">
            A live timeline that shows an AI agent&apos;s work step by step -
            thinking shimmer while running, then a collapsible summary.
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
              name: "items",
              type: "AgentActivityItem[]",
              defaultValue: "-",
              description: "Chronological activity entries (step, text, search, tool, trace).",
            },
            {
              name: "status",
              type: '"working" | "complete"',
              defaultValue: '"working"',
              description: "Working always stays expanded; complete can collapse.",
            },
            {
              name: "duration",
              type: "number",
              defaultValue: "0",
              description: "Elapsed seconds for the step/text summary.",
            },
            {
              name: "open",
              type: "boolean",
              defaultValue: "uncontrolled",
              description: "Controlled expanded state after complete.",
            },
            {
              name: "defaultOpen",
              type: "boolean",
              defaultValue: "false",
              description: "Initial open state when complete.",
            },
            {
              name: "collapseOnComplete",
              type: "boolean",
              defaultValue: "true",
              description: "Collapse when status flips from working to complete.",
            },
            {
              name: "activeLabel",
              type: "ReactNode",
              defaultValue: "derived",
              description: "Shimmer label while working.",
            },
            {
              name: "summary",
              type: "ReactNode",
              defaultValue: "derived",
              description: "Completed trigger label.",
            },
            {
              name: "maxHeight",
              type: "number",
              defaultValue: "208",
              description: "Max viewport height before the stream glides.",
            },
          ]}
        />
      </section>
    </article>
  )
}

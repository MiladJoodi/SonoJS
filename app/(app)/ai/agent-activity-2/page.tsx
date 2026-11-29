import * as React from "react"

import { AgentActivity2Steps } from "@/registry/ai/agent-activity-2/agent-activity-2-01/agent-activity-2-01"
import { AgentActivity2Reasoning } from "@/registry/ai/agent-activity-2/agent-activity-2-02/agent-activity-2-02"
import { AgentActivity2Search } from "@/registry/ai/agent-activity-2/agent-activity-2-03/agent-activity-2-03"
import { AgentActivity2Coding } from "@/registry/ai/agent-activity-2/agent-activity-2-04/agent-activity-2-04"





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
  "agent-activity-2",
  "Agent Activity 2"
)

const exampleDefs = [
  {
    name: "agent-activity-2-01",
    title: "Steps",
    description:
      "Auto-advancing checklist with a shimmer status and expandable timeline. Replay remounts the stage cycle.",
    npmRequires: ["lucide-react"],
  },
  {
    name: "agent-activity-2-02",
    title: "Reasoning",
    description:
      "`variant=\"reasoning\"` shows longer muted thought lines as the agent works.",
    npmRequires: ["lucide-react"],
  },
  {
    name: "agent-activity-2-03",
    title: "Search",
    description:
      "`variant=\"search\"` lists web results with a query row and external links.",
    npmRequires: ["lucide-react"],
  },
  {
    name: "agent-activity-2-04",
    title: "Coding",
    description:
      "`variant=\"coding\"` shows tool rows (read / edit / run) with selectable press state.",
    npmRequires: ["lucide-react"],
  },
]

const previews = {
  "agent-activity-2-01": AgentActivity2Steps,
  "agent-activity-2-02": AgentActivity2Reasoning,
  "agent-activity-2-03": AgentActivity2Search,
  "agent-activity-2-04": AgentActivity2Coding,
} as const

export default function AgentActivity2DocsPage() {
  return (
    <article className="w-full min-w-0 space-y-10">
      <DocsPageHeader
        title="Agent Activity 2"
        pathname="/ai/agent-activity-2"
        description={
          <p className="leading-relaxed text-muted-foreground">
            An expandable agent trace for steps, reasoning, search, and coding -
            shimmer while working, then a settled summary.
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
              name: "variant",
              type: '"steps" | "reasoning" | "search" | "coding"',
              defaultValue: '"steps"',
              description: "Which built-in trace demo to play.",
            },
            {
              name: "className",
              type: "string",
              defaultValue: "-",
              description: "Optional class names on the root section.",
            },
          ]}
        />
      </section>
    </article>
  )
}

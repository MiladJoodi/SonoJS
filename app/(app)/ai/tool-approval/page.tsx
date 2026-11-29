import * as React from "react"

import { ToolApprovalRunning } from "@/registry/ai/tool-approval/tool-approval-01/tool-approval-01"
import { ToolApprovalDefault } from "@/registry/ai/tool-approval/tool-approval-02/tool-approval-02"
import { ToolApprovalDenied } from "@/registry/ai/tool-approval/tool-approval-03/tool-approval-03"





import { ExampleRule } from "@/components/blocks"
import { AiExample, ExampleDescription } from "@/components/ai"
import { buildAiExampleUsage } from "@/lib/ai-example-usage"
import { aiExampleExportName } from "@/lib/ai-example-page-sources"

import {
  DocsApiProps,
  DocsPageHeader,
} from "@/components/docs"
import { aiDocsMetadata } from "@/lib/seo"

export const metadata = aiDocsMetadata("tool-approval", "Tool Approval")

const exampleDefs = [
  {
    name: "tool-approval-01",
    title: "Running",
    description:
      "Allow once to watch the live status roll - approving spinner, approved, running, then complete. Replay resets the demo.",
    requires: ["agent-code", "agent-disclosure"],
    npmRequires: ["lucide-react", "motion", "shiki"],
  },
  {
    name: "tool-approval-02",
    title: "Pending",
    description:
      "Terminal tool call with parameters open - same approve flow as Running.",
    requires: ["agent-code", "agent-disclosure"],
    npmRequires: ["lucide-react", "motion", "shiki"],
  },
  {
    name: "tool-approval-03",
    title: "Denied & error",
    description: "Settled denied and error states after the agent is blocked.",
    requires: ["agent-code", "agent-disclosure"],
    npmRequires: ["lucide-react", "motion", "shiki"],
  },
]

const previews = {
  "tool-approval-01": ToolApprovalRunning,
  "tool-approval-02": ToolApprovalDefault,
  "tool-approval-03": ToolApprovalDenied,
} as const

export default function ToolApprovalDocsPage() {
  return (
    <article className="w-full min-w-0 space-y-10">
      <DocsPageHeader
        title="Tool Approval"
        pathname="/ai/tool-approval"
        description={
          <p className="leading-relaxed text-muted-foreground">
            A permission prompt for approving an AI agent&apos;s tool call -
            status badge, expandable parameters, and allow / deny actions.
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
              name: "tool",
              type: "ReactNode",
              defaultValue: "-",
              description: "Tool name shown in mono under the title.",
            },
            {
              name: "title",
              type: "ReactNode",
              defaultValue: '"Allow this tool to run?"',
              description: "Primary question for the permission prompt.",
            },
            {
              name: "description",
              type: "ReactNode",
              defaultValue: "-",
              description: "Optional supporting copy under the tool name.",
            },
            {
              name: "parameters",
              type: "ToolApprovalParameter[]",
              defaultValue: "[]",
              description:
                "Expandable detail rows (`id`, `label`, `value`). Use `ToolApprovalCode` for highlighted snippets.",
            },
            {
              name: "status",
              type: "ToolApprovalStatus",
              defaultValue: '"pending"',
              description:
                "`pending` | `approving` | `approved` | `denied` | `running` | `complete` | `error`.",
            },
            {
              name: "open / defaultOpen / onOpenChange",
              type: "boolean / fn",
              defaultValue: "uncontrolled",
              description: "Controls the parameters disclosure.",
            },
            {
              name: "onApprove / onAlwaysAllow / onDeny",
              type: "() => void",
              defaultValue: "-",
              description: "Pending-state action handlers.",
            },
            {
              name: "className",
              type: "string",
              defaultValue: "-",
              description: "Merge classes on the card root.",
            },
          ]}
        />
      </section>
    </article>
  )
}

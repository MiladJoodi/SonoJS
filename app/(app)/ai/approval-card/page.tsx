import * as React from "react"

import { ApprovalCardQuestions } from "@/registry/ai/approval-card/approval-card-01/approval-card-01"
import { ApprovalCardDefault } from "@/registry/ai/approval-card/approval-card-02/approval-card-02"





import { ExampleRule } from "@/components/blocks"
import { AiExample, ExampleDescription } from "@/components/ai"
import { buildAiExampleUsage } from "@/lib/ai-example-usage"
import { aiExampleExportName } from "@/lib/ai-example-page-sources"

import {
  DocsApiProps,
  DocsPageHeader,
} from "@/components/docs"
import { aiDocsMetadata } from "@/lib/seo"

export const metadata = aiDocsMetadata("approval-card", "Approval Card")

const exampleDefs = [
  {
    name: "approval-card-01",
    title: "Questions",
    description:
      "Multi-step questions with checkboxes, radios, progress dots, and optional custom input.",
    requires: ["agent-disclosure", "button", "checkbox"],
    npmRequires: ["lucide-react", "motion"],
  },
  {
    name: "approval-card-02",
    title: "Basic",
    description:
      "Approve, request changes, or reject a proposed agent action. Settled states collapse via `AgentDisclosure`.",
    requires: ["agent-disclosure", "button", "checkbox"],
    npmRequires: ["lucide-react", "motion"],
  },
]

const previews = {
  "approval-card-01": ApprovalCardQuestions,
  "approval-card-02": ApprovalCardDefault,
} as const

export default function ApprovalCardDocsPage() {
  return (
    <article className="w-full min-w-0 space-y-10">
      <DocsPageHeader
        title="Approval Card"
        pathname="/ai/approval-card"
        description={
          <p className="leading-relaxed text-muted-foreground">
            A review card for approving an AI agent&apos;s proposed action -
            simple approve/reject or a short question flow.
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
              name: "title",
              type: "ReactNode",
              defaultValue: '"Approval required"',
              description: "Header title (rolls when questions change).",
            },
            {
              name: "description",
              type: "ReactNode",
              defaultValue: "-",
              description: "Body copy for simple (non-question) mode.",
            },
            {
              name: "status",
              type: "ApprovalCardStatus",
              defaultValue: '"pending"',
              description:
                "`pending` | `submitting` | `approved` | `rejected` | `changes-requested` | `answered`.",
            },
            {
              name: "questions",
              type: "ApprovalCardQuestion[]",
              defaultValue: "[]",
              description: "When set, switches to the stepped question flow.",
            },
            {
              name: "onApprove / onReject / onRequestChanges",
              type: "() => void",
              defaultValue: "-",
              description: "Simple-mode action handlers.",
            },
            {
              name: "onSubmit",
              type: "(answers) => void",
              defaultValue: "-",
              description: "Called when the last question is submitted.",
            },
            {
              name: "result",
              type: "ReactNode",
              defaultValue: "-",
              description: "Settled-state summary under the header.",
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

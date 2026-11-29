import * as React from "react"

import { TaskListDefault } from "@/registry/ai/task-list/task-list-01/task-list-01"
import { TaskListInChat } from "@/registry/ai/task-list/task-list-02/task-list-02"
import { TaskListChips } from "@/registry/ai/task-list/task-list-03/task-list-03"
import { TaskListTiming } from "@/registry/ai/task-list/task-list-04/task-list-04"
import { TaskListControlled } from "@/registry/ai/task-list/task-list-05/task-list-05"





import { ExampleRule } from "@/components/blocks"
import { AiExample, ExampleDescription } from "@/components/ai"
import { buildAiExampleUsage } from "@/lib/ai-example-usage"
import { aiExampleExportName } from "@/lib/ai-example-page-sources"

import {
  DocsApiProps,
  DocsPageHeader,
} from "@/components/docs"
import { aiDocsMetadata } from "@/lib/seo"

export const metadata = aiDocsMetadata("task-list", "Task List")

const exampleDefs = [
  {
    name: "task-list-01",
    title: "Task List",
    description:
      "Tasks reveal one unit at a time with soft height, blur, and a shimmering running title. File chips sit inline after the step label.",
    npmRequires: ["lucide-react", "motion"],
  },
  {
    name: "task-list-02",
    title: "In a chat",
    description:
      "Sending the message starts the run. The log streams under the user turn, and the answer only arrives once `onComplete` fires. Key the list on the turn id for a fresh run each send.",
    requires: ["prompt-input-2", "button", "popover", "select"],
    npmRequires: ["lucide-react", "motion"],
  },
  {
    name: "task-list-03",
    title: "Resource chips",
    description:
      "A step can name the files it touched. Pass `chips` and each renders inline after the label, with an optional glyph. Long names truncate rather than wrapping the row.",
    npmRequires: ["lucide-react", "motion"],
  },
  {
    name: "task-list-04",
    title: "Timing and collapse",
    description:
      "`startDelay` holds the first reveal, `stepInterval` paces the rest. Set `collapseOnComplete` so each task folds when its own steps land (or `\"all\"` to close together).",
    npmRequires: ["lucide-react", "motion"],
  },
  {
    name: "task-list-05",
    title: "Driving it from real events",
    description:
      "Pass `revealed` to advance units from real tool events. The internal timer stays off and every animation still plays as each unit lands.",
    requires: ["button"],
    npmRequires: ["lucide-react", "motion"],
  },
]

const previews = {
  "task-list-01": TaskListDefault,
  "task-list-02": TaskListInChat,
  "task-list-03": TaskListChips,
  "task-list-04": TaskListTiming,
  "task-list-05": TaskListControlled,
} as const

export default function TaskListDocsPage() {
  return (
    <article className="w-full min-w-0 space-y-10">
      <DocsPageHeader
        title="Task List"
        pathname="/ai/task-list"
        description={
          <p className="leading-relaxed text-muted-foreground">
            A streaming log of what an agent actually did. Tasks reveal one unit
            at a time with soft height, blur, and a shimmering running title.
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
              name: "tasks",
              type: "TaskListTask[]",
              defaultValue: "-",
              description:
                "Tasks with title, optional runningTitle/icon, and steps (label + chips).",
            },
            {
              name: "revealed",
              type: "number",
              defaultValue: "-",
              description:
                "Controlled unit count. Each task is 1 header + one unit per step.",
            },
            {
              name: "startDelay",
              type: "number",
              defaultValue: "320",
              description: "Ms before the first unit appears (uncontrolled).",
            },
            {
              name: "stepInterval",
              type: "number",
              defaultValue: "850",
              description: "Ms between automatic units (uncontrolled).",
            },
            {
              name: "collapseOnComplete",
              type: 'boolean | "all"',
              defaultValue: "-",
              description:
                "Collapse steps per task when done, or wait for the whole run (`\"all\"`). Off by default.",
            },
            {
              name: "collapseDelay",
              type: "number",
              defaultValue: "480",
              description: "Ms to hold completed steps before folding.",
            },
            {
              name: "onComplete",
              type: "() => void",
              defaultValue: "-",
              description: "Fires once when every unit has been revealed.",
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

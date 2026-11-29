import * as React from "react"

import { OpenInChatDefault } from "@/registry/ai/open-in-chat/open-in-chat-01/open-in-chat-01"





import { ExampleRule } from "@/components/blocks"
import { AiExample, ExampleDescription } from "@/components/ai"
import { buildAiExampleUsage } from "@/lib/ai-example-usage"
import { aiExampleExportName } from "@/lib/ai-example-page-sources"

import {
  DocsApiProps,
  DocsPageHeader,
} from "@/components/docs"
import { aiDocsMetadata } from "@/lib/seo"

export const metadata = aiDocsMetadata("open-in-chat", "Open In Chat")

const exampleDefs = [
  {
    name: "open-in-chat-01",
    title: "Default",
    description:
      "Pass a `query` to `OpenIn`, then compose provider items inside `OpenInContent`.",
    requires: ["button", "dropdown-menu"],
    npmRequires: ["lucide-react"],
  },
]

const previews = {
  "open-in-chat-01": OpenInChatDefault,
} as const

export default function OpenInChatDocsPage() {
  return (
    <article className="w-full min-w-0 space-y-10">
      <DocsPageHeader
        title="Open In Chat"
        pathname="/ai/open-in-chat"
        description={
          <p className="leading-relaxed text-muted-foreground">
            A dropdown that opens the same prompt in ChatGPT, Claude, Cursor,
            T3, Scira, or v0 with one click.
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
              name: "query",
              type: "string",
              description:
                "Prompt text shared with every provider link via context.",
            },
            {
              name: "…DropdownMenu",
              type: "DropdownMenu props",
              description: "`OpenIn` forwards remaining props to `DropdownMenu`.",
            },
            {
              name: "children",
              type: "ReactNode",
              description:
                "Compose `OpenInTrigger`, `OpenInContent`, and provider items.",
            },
          ]}
        />
      </section>
    </article>
  )
}

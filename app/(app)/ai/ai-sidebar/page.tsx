import * as React from "react"

import { AiSidebarDefault } from "@/registry/ai/ai-sidebar/ai-sidebar-01/ai-sidebar-01"
import { AiSidebarCollapsed } from "@/registry/ai/ai-sidebar/ai-sidebar-02/ai-sidebar-02"





import { ExampleRule } from "@/components/blocks"
import { AiExample, ExampleDescription } from "@/components/ai"
import { buildAiExampleUsage } from "@/lib/ai-example-usage"
import { aiExampleExportName } from "@/lib/ai-example-page-sources"

import {
  DocsApiProps,
  DocsPageHeader,
} from "@/components/docs"
import { aiDocsMetadata } from "@/lib/seo"

export const metadata = aiDocsMetadata("ai-sidebar", "AI Sidebar")

const exampleDefs = [
  {
    name: "ai-sidebar-01",
    title: "Expanded",
    description:
      "Brand header, new chat, quick nav, searchable history with pin/rename/delete, and a profile footer.",
    requires: ["button", "input", "avatar"],
    npmRequires: ["lucide-react", "motion"],
  },
  {
    name: "ai-sidebar-02",
    title: "Collapsed",
    description:
      "`collapsed` shows a compact icon rail. Toggle with `onToggleCollapse`.",
    requires: ["button", "input", "avatar"],
    npmRequires: ["lucide-react", "motion"],
  },
]

const previews = {
  "ai-sidebar-01": AiSidebarDefault,
  "ai-sidebar-02": AiSidebarCollapsed,
} as const

export default function AiSidebarDocsPage() {
  return (
    <article className="w-full min-w-0 space-y-10">
      <DocsPageHeader
        title="AI Sidebar"
        pathname="/ai/ai-sidebar"
        description={
          <p className="leading-relaxed text-muted-foreground">
            A feature-packed AI navigation sidebar - brand header, chat history
            groups, search, new chat, hover actions, collapsed rail, and user
            footer. Fully prop-driven.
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
              name: "brandName",
              type: "string",
              defaultValue: '"Sono"',
              description: "Brand title in the header.",
            },
            {
              name: "brandLogo",
              type: "ReactNode",
              defaultValue: "Bot icon",
              description: "Logo beside the brand title.",
            },
            {
              name: "navItems",
              type: "AiSidebarNavItem[]",
              defaultValue: "defaults",
              description: "Quick navigation rows (Images, Library, …).",
            },
            {
              name: "moreNavItems",
              type: "AiSidebarNavItem[]",
              defaultValue: "defaults",
              description: "Extra items under the More menu.",
            },
            {
              name: "chatHistoryGroups",
              type: "AiSidebarChatGroup[]",
              defaultValue: "defaults",
              description: "Grouped conversation lists.",
            },
            {
              name: "activeChatId",
              type: "string",
              defaultValue: '"chat-1"',
              description: "Currently selected chat id.",
            },
            {
              name: "user",
              type: "AiSidebarUser",
              defaultValue: "defaults",
              description: "Name, email, avatar, and plan for the footer.",
            },
            {
              name: "collapsed",
              type: "boolean",
              defaultValue: "false",
              description: "Compact 64px icon rail.",
            },
            {
              name: "searchQuery",
              type: "string",
              defaultValue: "-",
              description: "Controlled search query (optional).",
            },
            {
              name: "onNewChat",
              type: "() => void",
              defaultValue: "-",
              description: "New chat button callback.",
            },
            {
              name: "onSelectChat",
              type: "(chatId: string) => void",
              defaultValue: "-",
              description: "Fired when a conversation is selected.",
            },
            {
              name: "onToggleCollapse",
              type: "() => void",
              defaultValue: "-",
              description: "Expand / collapse control callback.",
            },
            {
              name: "onPinChat / onRenameChat / onDeleteChat",
              type: "callbacks",
              defaultValue: "-",
              description: "History item actions from the hover menu.",
            },
            {
              name: "className",
              type: "string",
              defaultValue: "-",
              description: "Optional class names on the root aside.",
            },
          ]}
        />
      </section>
    </article>
  )
}

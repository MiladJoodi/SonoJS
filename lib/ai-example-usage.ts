import type { BlockInstallUsage } from "@/components/blocks/block-install-drawer"
import { aiExampleConsumerImport } from "@/lib/ai-example-install-path"

/** Consumer integration snippet (same idea as block docs `app/page.tsx` usage). */
export function buildAiExampleUsage(
  registryName: string,
  exportName: string
): BlockInstallUsage[] {
  const from = aiExampleConsumerImport(registryName)
  return [
    {
      title: "app/page.tsx",
      code: `import { ${exportName} } from "${from}"

export default function Page() {
  return <${exportName} />
}`,
    },
  ]
}
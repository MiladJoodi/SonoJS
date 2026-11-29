/**
 * Consumer install mirrors docs authoring:
 * `components/ai/<category>/<registryName>/<registryName>.tsx`
 */
import { aiExampleParentSlug } from "@/lib/ai-example-parent-slug"

export const AI_EXAMPLE_INSTALL_ROOT = "ai"

export function aiExampleInstallRelative(registryName: string) {
  const parent = aiExampleParentSlug(registryName)
  return `components/${AI_EXAMPLE_INSTALL_ROOT}/${parent}/${registryName}/${registryName}.tsx`
}

export function aiExampleConsumerImport(registryName: string) {
  const parent = aiExampleParentSlug(registryName)
  return `@/components/${AI_EXAMPLE_INSTALL_ROOT}/${parent}/${registryName}/${registryName}`
}
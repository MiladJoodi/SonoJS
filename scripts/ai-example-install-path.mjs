/** Keep in sync with lib/ai-example-install-path.ts */
export const AI_EXAMPLE_INSTALL_ROOT = "ai"

export function aiExampleParentSlug(registryName) {
  const m = registryName.match(/^(.+)-(\d{2})$/)
  return m ? m[1] : registryName
}

export function aiExampleInstallRelative(registryName) {
  const parent = aiExampleParentSlug(registryName)
  return `components/${AI_EXAMPLE_INSTALL_ROOT}/${parent}/${registryName}/${registryName}.tsx`
}
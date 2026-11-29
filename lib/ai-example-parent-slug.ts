/** Parent folder slug from numbered AI example (`agent-activity-2-03` → `agent-activity-2`). */
export function aiExampleParentSlug(registryName: string) {
  const m = registryName.match(/^(.+)-(\d{2})$/)
  return m ? m[1]! : registryName
}

export function aiExampleAuthoringRel(registryName: string) {
  const parent = aiExampleParentSlug(registryName)
  return `registry/ai/${parent}/${registryName}/${registryName}.tsx`
}
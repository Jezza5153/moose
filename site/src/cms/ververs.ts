import type { CollectionAfterChangeHook, CollectionAfterDeleteHook, GlobalAfterChangeHook } from 'payload'

/** Publishing refreshes the whole site at once: it is small, and half-updated pages are worse than a rebuild. */
async function ververs(req: { context: Record<string, unknown>; payload: { logger: { warn: (m: unknown) => void } } }) {
  if (req.context.zaaien) return
  try {
    const { revalidatePath } = await import('next/cache')
    revalidatePath('/', 'layout')
  } catch (err) {
    req.payload.logger.warn({ err, msg: 'De website kon niet direct ververst worden; dat gebeurt vanzelf binnen een uur.' })
  }
}

const telt = (doc: { _status?: string }, vorige?: { _status?: string }) =>
  doc._status === undefined || doc._status === 'published' || vorige?._status === 'published'

export const naWijziging: CollectionAfterChangeHook = async ({ doc, previousDoc, req }) => {
  if (telt(doc, previousDoc)) await ververs(req)
  return doc
}
export const naVerwijderen: CollectionAfterDeleteHook = async ({ doc, req }) => {
  await ververs(req)
  return doc
}
export const naOnderdeel: GlobalAfterChangeHook = async ({ doc, previousDoc, req }) => {
  if (telt(doc, previousDoc)) await ververs(req)
  return doc
}
export const verversHooks = { afterChange: [naWijziging], afterDelete: [naVerwijderen] }

import type { CollectionAfterChangeHook, Payload } from 'payload'
import { site } from '../cms/voorbeeld'
import { haalInstellingen } from '../lib/inhoud'
import { maakBevestiging } from './opmaak'
import { postKlaar, stuurEen } from './post'
import { leesToken, maakToken } from './token'

export const TOESTEMMING = 'Ja, stuur mij ongeveer één keer per maand nieuws van Lazy Louis.'
const TIEN_MINUTEN = 10 * 60 * 1000
const DAG = 24 * 60 * 60 * 1000
/** More than this many new addresses in an hour is a script, not a busy evening. */
const MAX_PER_UUR = 60

type Abonnee = { id: number; email: string; voornaam?: string | null; status: string; laatsteBevestigingsmail?: string | null }

async function mailBevestiging(payload: Payload, a: Abonnee) {
  const i = await haalInstellingen()
  const link = `${site()}/nieuwsbrief/bevestigen?t=${maakToken('bevestig', a.id)}`
  await stuurEen({ aan: a.email, ...maakBevestiging(i, site(), link, a.voornaam) }, `bevestig-${a.id}-${Math.floor(Date.now() / TIEN_MINUTEN)}`)
  await payload.update({ collection: 'abonnees', id: a.id, data: { laatsteBevestigingsmail: new Date().toISOString() }, context: { stil: true } })
}

export type Uitkomst = 'verstuurd' | 'ongeldig' | 'druk' | 'storing'

/**
 * Signing up never tells whether an address was already on the list (that is nobody's business),
 * and nobody is on the list before clicking the link in the mail.
 */
export async function aanmelden(payload: Payload, invoer: { email: unknown; voornaam?: unknown; bron: string }): Promise<Uitkomst> {
  const email = typeof invoer.email === 'string' ? invoer.email.trim().toLowerCase() : ''
  const voornaam = typeof invoer.voornaam === 'string' ? invoer.voornaam.replace(/[<>\r\n]/g, '').trim().slice(0, 60) || null : null
  if (email.length > 200 || !/^[^\s@<>"',;:()[\]\\]+@[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(email)) return 'ongeldig'
  if (!postKlaar()) return 'storing'

  const nu = Date.now()
  const nuIso = new Date(nu).toISOString()
  const { docs } = await payload.find({ collection: 'abonnees', where: { email: { equals: email } }, limit: 1, depth: 0 })
  let abonnee = docs[0] as Abonnee | undefined
  if (abonnee?.status === 'actief') return 'verstuurd'
  if (abonnee?.laatsteBevestigingsmail && nu - Date.parse(abonnee.laatsteBevestigingsmail) < TIEN_MINUTEN) return 'verstuurd'

  const { totalDocs } = await payload.count({ collection: 'abonnees', where: { laatsteBevestigingsmail: { greater_than: new Date(nu - 60 * 60 * 1000).toISOString() } } })
  if (totalDocs >= MAX_PER_UUR) return 'druk'
  // Addresses that never confirmed are not ours to keep.
  await payload.delete({ collection: 'abonnees', where: { and: [{ status: { equals: 'wacht' } }, { aangemeldOp: { less_than: new Date(nu - 30 * DAG).toISOString() } }] } })

  const gegevens = { status: 'wacht' as const, voornaam: voornaam ?? abonnee?.voornaam ?? null, bron: invoer.bron, toestemming: TOESTEMMING, aangemeldOp: nuIso }
  try {
    abonnee = (abonnee
      ? await payload.update({ collection: 'abonnees', id: abonnee.id, data: gegevens, context: { stil: true } })
      : await payload.create({ collection: 'abonnees', data: { email, ...gegevens }, context: { stil: true } })) as Abonnee
    await mailBevestiging(payload, abonnee)
    return 'verstuurd'
  } catch (err) {
    payload.logger.error({ err, msg: 'Aanmelden voor de nieuwsbrief ging mis' })
    return 'storing'
  }
}

/** Someone added by hand gets the same confirmation mail as everybody else. */
export const bevestigNaToevoegen: CollectionAfterChangeHook = async ({ doc, operation, req }) => {
  if (operation !== 'create' || req.context.stil || req.context.zaaien) return doc
  try {
    const i = await haalInstellingen()
    const link = `${site()}/nieuwsbrief/bevestigen?t=${maakToken('bevestig', doc.id)}`
    await stuurEen({ aan: doc.email, ...maakBevestiging(i, site(), link, doc.voornaam) }, `bevestig-${doc.id}-hand`)
    await req.payload.update({ collection: 'abonnees', id: doc.id, data: { laatsteBevestigingsmail: new Date().toISOString(), aangemeldOp: new Date().toISOString() }, req, context: { stil: true } })
  } catch (err) {
    req.payload.logger.error({ err, msg: 'De bevestigingsmail kon niet weg' })
  }
  return doc
}

export async function bevestig(payload: Payload, token: unknown): Promise<boolean> {
  const id = leesToken('bevestig', token)
  if (!id) return false
  const { docs } = await payload.find({ collection: 'abonnees', where: { id: { equals: id } }, limit: 1, depth: 0 })
  const a = docs[0] as Abonnee | undefined
  if (!a) return false
  if (a.status === 'actief') return true
  if (a.status !== 'wacht') return false // unsubscribed after this mail was sent: an old link does not undo that
  await payload.update({ collection: 'abonnees', id, data: { status: 'actief', bevestigdOp: new Date().toISOString(), uitgeschrevenOp: null }, context: { stil: true } })
  return true
}

export async function schrijfUit(payload: Payload, token: unknown): Promise<boolean> {
  const id = leesToken('uitschrijven', token)
  if (!id) return false
  const { docs } = await payload.find({ collection: 'abonnees', where: { id: { equals: id } }, limit: 1, depth: 0 })
  if (docs[0] && (docs[0] as Abonnee).status !== 'uitgeschreven')
    await payload.update({ collection: 'abonnees', id, data: { status: 'uitgeschreven', uitgeschrevenOp: new Date().toISOString() }, context: { stil: true } })
  return true // already gone is also gone
}

/** A hard bounce or a spam complaint: stop mailing at once. */
export async function markeerOnbereikbaar(payload: Payload, email: string, klacht: boolean) {
  await payload.update({
    collection: 'abonnees', where: { email: { equals: email.trim().toLowerCase() } },
    data: klacht ? { status: 'uitgeschreven', uitgeschrevenOp: new Date().toISOString() } : { status: 'onbereikbaar' }, context: { stil: true },
  })
}

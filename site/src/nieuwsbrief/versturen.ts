import { sql } from '@payloadcms/db-postgres'
import type { Payload } from 'payload'
import { site } from '../cms/voorbeeld'
import { komendeAgenda } from '../lib/agenda'
import { schrijfDatum, tijdNl } from '../lib/datum'
import { haalAgenda, haalInstellingen, haalOpeningstijden } from '../lib/inhoud'
import type { Instellingen } from '../lib/types'
import { maakBrief, type Brief } from './opmaak'
import { PostFout, stuurStapel, type Mail } from './post'
import { maakToken } from './token'

type Rij = Record<string, unknown>
type Db = { drizzle: { execute: (q: ReturnType<typeof sql>) => Promise<{ rows: Rij[] }> } }
const db = (payload: Payload) => (payload.db as unknown as Db).drizzle

const STAPEL = 100
/** Resend allows a few calls per second; this keeps us well below that. */
const PAUZE_MS = 600
/** A send that has been silent this long has crashed and may be picked up again. */
const VASTGELOPEN = '6 minutes'

export async function maakInhoud(payload: Payload, id: number): Promise<{ brief: Brief; i: Instellingen; status: string }> {
  const doc = (await payload.findByID({ collection: 'nieuwsbrieven', id, depth: 1 })) as unknown as Rij & { foto?: { url?: string; alt?: string } | null }
  const [i, agenda, uren] = await Promise.all([haalInstellingen(), haalAgenda(), haalOpeningstijden()])
  const avonden = doc.toonAgenda
    ? komendeAgenda(agenda, uren).slice(0, 4).map(({ item, datum }) => ({ titel: item.titel, samenvatting: item.samenvatting, wanneer: `${schrijfDatum(datum)}, vanaf ${tijdNl(item.begint)} uur` }))
    : []
  return {
    i, status: String(doc.status),
    brief: {
      onderwerp: String(doc.onderwerp), voorregel: doc.voorregel as string, inhoud: doc.inhoud, knopTekst: doc.knopTekst as string, knopLink: doc.knopLink as string, avonden,
      foto: doc.foto?.url ? { url: doc.foto.url, alt: doc.foto.alt ?? '' } : null,
    },
  }
}

export function mailVoor(brief: Brief, i: Instellingen, abonnee: { id: number; email: string }): Mail {
  const token = maakToken('uitschrijven', abonnee.id)
  const { html, tekst } = maakBrief(brief, i, site(), `${site()}/nieuwsbrief/uitschrijven?t=${token}`)
  return {
    aan: abonnee.email, onderwerp: brief.onderwerp, html, tekst,
    // Lets Gmail and Outlook show their own unsubscribe button (RFC 8058).
    koppen: { 'List-Unsubscribe': `<${site()}/nieuwsbrief/uitschrijven/direct?t=${token}>`, 'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click' },
  }
}

export const telActief = async (payload: Payload) => (await payload.count({ collection: 'abonnees', where: { status: { equals: 'actief' } } })).totalDocs

export type Resultaat = { ok: true; verzonden: number; mislukt: number } | { ok: false; reden: string }

/**
 * Sends a letter to every confirmed reader, exactly once.
 * 1. The status flips from "concept" to "bezig" in a single statement, so a double click sends once.
 * 2. Every reader gets one row in "verzendingen" (unique per letter), written before anything is sent.
 * 3. Batches follow a fixed order and carry a key Resend remembers: if we crash halfway and start again,
 *    the same batch has the same key and is not delivered twice.
 */
export async function verstuur(payload: Payload, id: number, pauze = PAUZE_MS): Promise<Resultaat> {
  const claim = await db(payload).execute(sql`
    UPDATE nieuwsbrieven SET status = 'bezig', begonnen_op = now(), updated_at = now()
    WHERE id = ${id} AND (status = 'concept' OR (status = 'bezig' AND begonnen_op < now() - ${VASTGELOPEN}::interval))
    RETURNING id`)
  if (!claim.rows.length) return { ok: false, reden: 'Deze nieuwsbrief is al verstuurd, of wordt op dit moment verstuurd.' }

  const { brief, i } = await maakInhoud(payload, id)
  await db(payload).execute(sql`
    INSERT INTO verzendingen (nieuwsbrief_id, abonnee_id, status)
    SELECT ${id}, a.id, 'klaar' FROM abonnees a WHERE a.status = 'actief'
    ON CONFLICT (nieuwsbrief_id, abonnee_id) DO NOTHING`)

  let fout: string | null = null
  for (;;) {
    const { rows } = await db(payload).execute(sql`
      SELECT v.id, a.id AS abonnee_id, a.email, a.status FROM verzendingen v JOIN abonnees a ON a.id = v.abonnee_id
      WHERE v.nieuwsbrief_id = ${id} AND v.status = 'klaar' ORDER BY v.id LIMIT ${STAPEL}`)
    if (!rows.length) break
    const weg = rows.filter((r) => r.status !== 'actief') // unsubscribed in the meantime
    const mensen = rows.filter((r) => r.status === 'actief')
    if (weg.length) await zet(payload, weg.map((r) => Number(r.id)), 'overgeslagen')
    if (!mensen.length) continue
    try {
      const mails = mensen.map((r) => mailVoor(brief, i, { id: Number(r.abonnee_id), email: String(r.email) }))
      const fouten = await stuurStapel(mails, `brief-${id}-${mensen[0].id}-${mensen.at(-1)!.id}`)
      const slecht = new Set(fouten.map((f) => f.index))
      await zet(payload, mensen.filter((_, n) => !slecht.has(n)).map((r) => Number(r.id)), 'verzonden')
      for (const f of fouten) if (mensen[f.index]) await zet(payload, [Number(mensen[f.index].id)], 'mislukt', f.fout)
    } catch (err) {
      fout = err instanceof PostFout ? err.message : 'Onverwachte fout bij het versturen.'
      payload.logger.error({ err, msg: `Nieuwsbrief ${id} is halverwege gestopt` })
      break
    }
    // A sign of life, so nobody else picks this letter up while we are still busy.
    await db(payload).execute(sql`UPDATE nieuwsbrieven SET begonnen_op = now() WHERE id = ${id}`)
    await new Promise((r) => setTimeout(r, pauze))
  }

  const { rows: [t] } = await db(payload).execute(sql`
    SELECT count(*) FILTER (WHERE status = 'verzonden')::int AS verzonden, count(*) FILTER (WHERE status = 'mislukt')::int AS mislukt, count(*) FILTER (WHERE status = 'klaar')::int AS over
    FROM verzendingen WHERE nieuwsbrief_id = ${id}`)
  const verzonden = Number(t.verzonden), mislukt = Number(t.mislukt), over = Number(t.over)
  if (fout) {
    // Nothing went out yet: back to draft. Otherwise it stays "bezig" and the button offers to finish it.
    await db(payload).execute(verzonden
      ? sql`UPDATE nieuwsbrieven SET aantal_verzonden = ${verzonden}, aantal_mislukt = ${mislukt}, begonnen_op = now() - interval '1 day' WHERE id = ${id}`
      : sql`UPDATE nieuwsbrieven SET status = 'concept', begonnen_op = NULL WHERE id = ${id}`)
    return { ok: false, reden: verzonden ? `${verzonden} verstuurd, nog ${over} te gaan. ${fout} Klik later op "Afmaken"; niemand krijgt hem dubbel.` : `Er is niets verstuurd. ${fout}` }
  }
  await db(payload).execute(sql`UPDATE nieuwsbrieven SET status = 'verzonden', verzonden_op = now(), aantal_verzonden = ${verzonden}, aantal_mislukt = ${mislukt}, updated_at = now() WHERE id = ${id}`)
  return { ok: true, verzonden, mislukt }
}

const zet = (payload: Payload, ids: number[], status: string, fout: string | null = null) =>
  ids.length
    ? db(payload).execute(sql`UPDATE verzendingen SET status = ${status}, fout = ${fout}, updated_at = now() WHERE id IN (${sql.join(ids.map((n) => sql`${n}`), sql`, `)})`)
    : Promise.resolve({ rows: [] })

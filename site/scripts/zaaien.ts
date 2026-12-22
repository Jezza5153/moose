/**
 * Fills an empty CMS with the starting content and makes the first account. Safe to run on every deploy:
 * anything that already has content is left alone, so nothing Kim or Jeremy changed is ever overwritten.
 * Run with: npx payload run scripts/zaaien.ts
 */
import path from 'node:path'
import config from '@payload-config'
import { getPayload } from 'payload'
import { FOTOS, type FotoNaam } from '../src/content/fotos'
import * as kaarten from '../src/content/kaarten'
import * as s from '../src/content/standaard'
import { vragen } from '../src/content/vragen'
import type { Foto } from '../src/lib/types'

const payload = await getPayload({ config })
const context = { zaaien: true }
const log = (m: string) => payload.logger.info(`Zaaien: ${m}`)
const dag = (d: string) => `${d}T12:00:00.000Z`
const regels = (r: string[]) => r.map((regel) => ({ regel }))

const { totalDocs: mensen } = await payload.count({ collection: 'gebruikers' })
if (!mensen) {
  const email = process.env.EERSTE_BEHEERDER_EMAIL, password = process.env.EERSTE_BEHEERDER_WACHTWOORD
  if (email && password && password.length >= 12) {
    await payload.create({ collection: 'gebruikers', data: { email, password, naam: 'Jeremy', rol: 'beheerder' }, context })
    log('eerste beheerder gemaakt')
  } else log('nog geen beheerder: zet EERSTE_BEHEERDER_EMAIL en EERSTE_BEHEERDER_WACHTWOORD (minstens 12 tekens)')
}

const ids = new Map<string, number>()
async function fotoId(f: Foto | FotoNaam): Promise<number> {
  const naam = (typeof f === 'string' ? f : path.basename(f.url, '.jpg')) as FotoNaam
  const bekend = ids.get(naam)
  if (bekend) return bekend
  const { docs } = await payload.find({ collection: 'fotos', where: { filename: { equals: `${naam}.jpg` } }, limit: 1 })
  const { alt, focusX, focusY } = FOTOS[naam] as Foto
  const doc = docs[0] ?? (await payload.create({ collection: 'fotos', data: { alt, focalX: focusX ?? 50, focalY: focusY ?? 50 }, filePath: path.resolve('public/foto', `${naam}.jpg`), context }))
  ids.set(naam, doc.id)
  return doc.id
}

type Globaal = Parameters<typeof payload.updateGlobal>[0]
async function vul(slug: string, leeg: string, maak: () => Promise<Record<string, unknown>>) {
  const nu = (await payload.findGlobal({ slug: slug as never, depth: 0, draft: true })) as unknown as Record<string, unknown>
  const waarde = nu[leeg]
  if (Array.isArray(waarde) ? waarde.length && nu.updatedAt : waarde) return
  await payload.updateGlobal({ slug: slug as never, data: { ...(await maak()), _status: 'published' }, context } as Globaal)
  log(slug)
}

await vul('instellingen', 'naam', async () => ({ ...s.instellingen, eigenLogo: null }))
await vul('openingstijden', 'dagen', async () => ({ ...s.openingstijden, uitzonderingen: s.openingstijden.uitzonderingen.map((u) => ({ ...u, van: dag(u.van), tot: dag(u.tot) })) }))
for (const k of [kaarten.lunch, kaarten.diner, kaarten.dranken])
  await vul(`kaart-${k.soort}`, 'secties', async () => ({ titel: k.titel, ondertitel: k.ondertitel, intro: k.intro, foto: await fotoId(k.foto as FotoNaam), secties: k.secties, notities: regels(k.notities), seo: k.seo }))
await vul('startpagina', 'heroTekst', async () => {
  const p = s.startpagina
  const deuren = [], fotos = []
  for (const d of p.deuren) deuren.push({ ...d, foto: await fotoId(d.foto) })
  for (const f of p.fotos) fotos.push(await fotoId(f))
  return { ...p, heroFoto: await fotoId(p.heroFoto), verhaalFoto: await fotoId(p.verhaalFoto), deuren, fotos, reserverenRegels: regels(p.reserverenRegels) }
})
await vul('verhaal', 'intro', async () => {
  const weetjes = []
  for (const w of s.verhaal.weetjes) weetjes.push({ ...w, foto: w.foto ? await fotoId(w.foto) : null })
  return { ...s.verhaal, foto: await fotoId(s.verhaal.foto), weetjes }
})
await vul('vragen', 'lijst', async () => ({ lijst: vragen }))
await vul('vacatures-pagina', 'intro', async () => ({ ...s.vacaturesPagina }))

type Maak = Parameters<typeof payload.create>[0]
async function vulLijst(collection: string, docs: Record<string, unknown>[]) {
  const { totalDocs } = await payload.count({ collection: collection as never })
  if (totalDocs) return
  for (const data of docs) await payload.create({ collection: collection as never, data: { _status: 'published', ...data }, context } as Maak)
  log(`${collection}: ${docs.length}`)
}
await vulLijst('nieuws', [
  ...s.nieuws.map((n) => ({ ...n, datum: dag(n.datum), foto: null })),
  // Waits for Kim's yes on the new name before it goes online.
  { ...s.nieuwsConcept, datum: dag(s.nieuwsConcept.datum), foto: null, _status: 'draft' },
])
await vulLijst('vacatures', s.vacatures.map((v) => ({ ...v, aanbod: regels(v.aanbod) })))
await vulLijst('agenda', [
  ...s.agenda.map((a) => ({ ...a, foto: null })),
  // An example for Kim, not online: she asked for room for evenings like this one.
  { titel: 'Hollandse avond', soort: 'eenmalig', datum: dag('2027-03-05'), begint: '20:00', eindigt: '23:00', samenvatting: 'Voorbeeld, staat niet online. Pas de datum en de tekst aan en klik op Publiceren.', _status: 'draft' },
])
// All library photos, so there is something to choose from on day one.
for (const naam of Object.keys(FOTOS) as FotoNaam[]) await fotoId(naam)

log('klaar')
process.exit(0)

import { draftMode } from 'next/headers'
import { cache } from 'react'
import { site } from '../cms/voorbeeld'
import * as kaartenStandaard from '../content/kaarten'
import * as standaard from '../content/standaard'
import { vragen as standaardVragen } from '../content/vragen'
import { foto as standaardFoto, type FotoNaam } from '../content/fotos'
import { kalenderdag } from './datum'
import type { AgendaItem, Foto, Instellingen, Kaart, KaartSoort, Nieuwsbericht, Openingstijden, RijkeTekst, Startpagina, Vacature, VacaturesPagina, Verhaal, Vraag, VraagPlek } from './types'

/**
 * Everything the pages show comes through here.
 * With a database: from the CMS. Without one (a bare preview deployment): the built-in starting content.
 * A database that is configured but broken is an error, never a silent fallback to old prices.
 */
export const heeftDatabase = () => Boolean(process.env.DATABASE_URL)

const cms = cache(async () => {
  const [{ getPayload }, { default: config }] = await Promise.all([import('payload'), import('@payload-config')])
  return getPayload({ config })
})
/** True while an editor looks at a draft from the CMS. Outside a request (mail, scripts) there is no draft mode. */
const conceptModus = async () => {
  try { return (await draftMode()).isEnabled } catch { return false }
}

type Doc = Record<string, any> // eslint-disable-line @typescript-eslint/no-explicit-any -- raw CMS documents, mapped to typed content below
const naarFoto = (f: unknown): Foto | null => {
  const d = f as Doc | null | undefined
  if (!d || typeof d !== 'object' || !d.url) return null
  // Files we serve ourselves are addressed without the domain, so they work on every address the site has.
  const url = String(d.url).startsWith(`${site()}/`) ? String(d.url).slice(site().length) : String(d.url)
  return { url, alt: d.alt ?? '', width: d.width || 1200, height: d.height || 800, focusX: d.focalX ?? undefined, focusY: d.focalY ?? undefined }
}
const regels = (r: Doc[] | null | undefined): string[] => (r ?? []).map((x) => x.regel).filter(Boolean)

async function onderdeel(slug: string): Promise<Doc> {
  const payload = await cms()
  const draft = await conceptModus()
  return (await payload.findGlobal({ slug: slug as never, depth: 1, draft })) as Doc
}
async function lijst(collection: string, opties: { sort?: string; where?: Doc; limit?: number } = {}): Promise<Doc[]> {
  const payload = await cms()
  const draft = await conceptModus()
  const where = draft ? opties.where : { and: [{ _status: { equals: 'published' } }, ...(opties.where ? [opties.where] : [])] }
  const { docs } = await payload.find({ collection: collection as never, depth: 2, draft, limit: opties.limit ?? 100, sort: opties.sort, where: where as never })
  return docs as Doc[]
}

export const haalInstellingen = cache(async (): Promise<Instellingen> => {
  if (!heeftDatabase()) return standaard.instellingen
  const d = await onderdeel('instellingen')
  return { ...(d as Instellingen), eigenLogo: naarFoto(d.eigenLogo), aankondiging: d.aankondiging ?? null }
})

export const haalOpeningstijden = cache(async (): Promise<Openingstijden> => {
  if (!heeftDatabase()) return standaard.openingstijden
  const d = await onderdeel('openingstijden')
  return {
    dagen: d.dagen ?? [], zondagenBeperkt: Boolean(d.zondagenBeperkt), toelichting: d.toelichting,
    uitzonderingen: (d.uitzonderingen ?? []).map((u: Doc) => ({ van: kalenderdag(u.van), tot: kalenderdag(u.tot), open: Boolean(u.open), opent: u.opent, sluit: u.sluit, reden: u.reden })),
  }
})

export const haalKaart = cache(async (soort: KaartSoort): Promise<Kaart> => {
  if (!heeftDatabase()) {
    const k = kaartenStandaard[soort]
    return { ...k, foto: standaardFoto(k.foto as FotoNaam) }
  }
  const d = await onderdeel(`kaart-${soort}`)
  return {
    soort, titel: d.titel, ondertitel: d.ondertitel, intro: d.intro, foto: naarFoto(d.foto), notities: regels(d.notities), seo: d.seo, gewijzigdOp: d.updatedAt,
    secties: (d.secties ?? [])
      .map((s: Doc) => ({ titel: s.titel, intro: s.intro, gerechten: (s.gerechten ?? []).filter((g: Doc) => !g.verborgen) }))
      .filter((s: Doc) => s.gerechten.length),
  }
})

export const haalStartpagina = cache(async (): Promise<Startpagina> => {
  if (!heeftDatabase()) return standaard.startpagina
  const d = await onderdeel('startpagina')
  return {
    ...(d as Startpagina), heroFoto: naarFoto(d.heroFoto) ?? standaard.startpagina.heroFoto, verhaalFoto: naarFoto(d.verhaalFoto) ?? standaard.startpagina.verhaalFoto,
    reserverenRegels: regels(d.reserverenRegels), fotos: (d.fotos ?? []).map(naarFoto).filter(Boolean) as Foto[],
    deuren: (d.deuren ?? []).map((x: Doc) => ({ ...x, foto: naarFoto(x.foto) })).filter((x: Doc) => x.foto),
  }
})

export const haalVerhaal = cache(async (): Promise<Verhaal> => {
  if (!heeftDatabase()) return standaard.verhaal
  const d = await onderdeel('verhaal')
  return { ...(d as Verhaal), foto: naarFoto(d.foto) ?? standaard.verhaal.foto, kroniek: d.kroniek ?? [], weetjes: (d.weetjes ?? []).map((w: Doc) => ({ ...w, foto: naarFoto(w.foto) })) }
})

export const haalAgenda = cache(async (): Promise<AgendaItem[]> => {
  if (!heeftDatabase()) return standaard.agenda
  return (await lijst('agenda')).map((d) => ({ ...(d as AgendaItem), datum: d.datum ? kalenderdag(d.datum) : null, foto: naarFoto(d.foto) }))
})

const naarBericht = (d: Doc): Nieuwsbericht => ({ titel: d.titel, slug: d.slug, datum: kalenderdag(d.datum), samenvatting: d.samenvatting, inhoud: d.inhoud, foto: naarFoto(d.foto) })
export const haalNieuws = cache(async (): Promise<Nieuwsbericht[]> => (heeftDatabase() ? (await lijst('nieuws', { sort: '-datum' })).map(naarBericht) : standaard.nieuws))
export const haalBericht = cache(async (slug: string): Promise<Nieuwsbericht | null> => {
  if (!heeftDatabase()) return standaard.nieuws.find((n) => n.slug === slug) ?? null
  const [d] = await lijst('nieuws', { where: { slug: { equals: slug } }, limit: 1 })
  return d ? naarBericht(d) : null
})

export const haalVacatures = cache(async (): Promise<Vacature[]> => {
  if (!heeftDatabase()) return standaard.vacatures
  return (await lijst('vacatures', { sort: 'createdAt' })).map((d) => ({ titel: d.titel, uren: d.uren, tekst: d.tekst, aanbod: regels(d.aanbod) }))
})
export const haalVacaturesPagina = cache(async (): Promise<VacaturesPagina> => (heeftDatabase() ? ((await onderdeel('vacatures-pagina')) as VacaturesPagina) : standaard.vacaturesPagina))

/** Only answered questions; the others are Kim's to-do list. */
export const haalVragen = cache(async (op: VraagPlek): Promise<{ vraag: string; antwoord: string }[]> => {
  const alle: Vraag[] = heeftDatabase() ? (((await onderdeel('vragen')).lijst ?? []) as Vraag[]) : standaardVragen
  return alle.filter((v) => v.op?.includes(op) && v.antwoord?.trim()).map((v) => ({ vraag: v.vraag, antwoord: v.antwoord! }))
})

export type Blok =
  | { blockType: 'tekst'; tekst: RijkeTekst }
  | { blockType: 'fotoTekst'; foto: Foto | null; tekst: RijkeTekst; kant: 'links' | 'rechts' }
  | { blockType: 'fotostrook'; fotos: Foto[] }
  | { blockType: 'knop'; tekst: string; link: string }
export type EigenPagina = { titel: string; slug: string; intro?: string | null; blokken: Blok[]; seo: { titel?: string | null; omschrijving?: string | null }; inMenu: boolean; gewijzigdOp: string }
const naarPagina = (d: Doc): EigenPagina => ({
  titel: d.titel, slug: d.slug, intro: d.intro, seo: d.seo ?? {}, inMenu: Boolean(d.inMenu), gewijzigdOp: d.updatedAt,
  blokken: (d.blokken ?? []).map((b: Doc) => (b.blockType === 'fotoTekst' ? { ...b, foto: naarFoto(b.foto) } : b.blockType === 'fotostrook' ? { ...b, fotos: (b.fotos ?? []).map(naarFoto).filter(Boolean) } : b)),
})
export const haalPaginas = cache(async (): Promise<EigenPagina[]> => (heeftDatabase() ? (await lijst('paginas')).map(naarPagina) : []))
export const haalPagina = cache(async (slug: string): Promise<EigenPagina | null> => {
  if (!heeftDatabase()) return null
  const [d] = await lijst('paginas', { where: { slug: { equals: slug } }, limit: 1 })
  return d ? naarPagina(d) : null
})

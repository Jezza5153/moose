import { WEEK, dagVan, dagenInMaand, minuten, nuInAmsterdam, plusDagen, schrijfDatum, tijdNl, type Moment } from './datum'
import type { Dag, Openingstijden, Uitzondering } from './types'

export type Slot = { van: string; tot: string }
export type DagStand = { datum: string; slot: Slot | null; uitzondering?: Uitzondering }

export function isOpenZondag(datum: string): boolean {
  const [j, m, d] = datum.split('-').map(Number)
  return dagVan(datum) === 'zondag' && (d <= 7 || d + 7 > dagenInMaand(j, m))
}

/** The opening hours on one calendar day. An exception always wins from the weekly rhythm. */
export function dagStand(o: Openingstijden, datum: string): DagStand {
  const uitzondering = o.uitzonderingen.find((u) => u.van <= datum && datum <= u.tot)
  if (uitzondering) {
    const { open, opent, sluit } = uitzondering
    return { datum, uitzondering, slot: open && opent && sluit ? { van: opent, tot: sluit } : null }
  }
  const dag = o.dagen.find((d) => d.dag === dagVan(datum))
  if (!dag?.open || !dag.van || !dag.tot) return { datum, slot: null }
  if (dag.dag === 'zondag' && o.zondagenBeperkt && !isOpenZondag(datum)) return { datum, slot: null }
  return { datum, slot: { van: dag.van, tot: dag.tot } }
}

export type Status = { open: boolean; kort: string; tekst: string }

export function status(o: Openingstijden, nu: Moment = nuInAmsterdam()): Status {
  const { slot, uitzondering } = dagStand(o, nu.datum)
  if (slot && nu.minuten >= minuten(slot.van) && nu.minuten < minuten(slot.tot))
    return { open: true, kort: 'Nu open', tekst: `Nu open tot ${tijdNl(slot.tot)} uur` }
  if (slot && nu.minuten < minuten(slot.van))
    return { open: false, kort: 'Nog gesloten', tekst: `Vandaag open vanaf ${tijdNl(slot.van)} uur` }
  for (let i = 1; i <= 60; i++) {
    const datum = plusDagen(nu.datum, i)
    const volgende = dagStand(o, datum).slot
    if (!volgende) continue
    const wanneer = i === 1 ? 'morgen' : i < 7 ? schrijfDatum(datum, { weekday: 'long' }) : schrijfDatum(datum)
    const reden = !slot && uitzondering?.reden ? ` (${uitzondering.reden})` : ''
    return { open: false, kort: 'Gesloten', tekst: `Nu gesloten${reden}, ${wanneer} open vanaf ${tijdNl(volgende.van)} uur` }
  }
  return { open: false, kort: 'Gesloten', tekst: 'Nu gesloten' }
}

export type WeekRij = { dag: Dag; uren: string; gesloten: boolean; beperkt: boolean }

/** The weekly rhythm, Monday first. Exceptions are listed separately (see komendeUitzonderingen). */
export function weekRijen(o: Openingstijden): WeekRij[] {
  return WEEK.map((dag) => {
    const d = o.dagen.find((x) => x.dag === dag)
    if (!d?.open || !d.van || !d.tot) return { dag, uren: 'Gesloten', gesloten: true, beperkt: false }
    return { dag, uren: `${tijdNl(d.van)} – ${tijdNl(d.tot)}`, gesloten: false, beperkt: dag === 'zondag' && o.zondagenBeperkt }
  })
}

export function openZondagen(o: Openingstijden, vanaf: string, aantal: number): string[] {
  const uit: string[] = []
  for (let i = 0; i < 200 && uit.length < aantal; i++) {
    const datum = plusDagen(vanaf, i)
    if (dagVan(datum) === 'zondag' && dagStand(o, datum).slot) uit.push(datum)
  }
  return uit
}

export type AfwijkendeDag = { datum: string; uren: string; gesloten: boolean; reden?: string | null }

/** Every exceptional day from today on, one row per day, as far ahead as `dagen`. */
export function komendeUitzonderingen(o: Openingstijden, vanaf: string, dagen = 45): AfwijkendeDag[] {
  const uit: AfwijkendeDag[] = []
  for (let i = 0; i < dagen; i++) {
    const { datum, slot, uitzondering } = dagStand(o, plusDagen(vanaf, i))
    if (!uitzondering) continue
    uit.push({ datum, gesloten: !slot, uren: slot ? `${tijdNl(slot.van)} – ${tijdNl(slot.tot)}` : 'Gesloten', reden: uitzondering.reden })
  }
  return uit
}

/** One line that stays true all day, for the first paint and for search engines. */
export function weekInEenZin(o: Openingstijden): string {
  const open = o.dagen.filter((d) => d.open && d.dag !== 'zondag')
  if (!open.length) return ''
  const volgorde = WEEK.filter((w) => open.some((d) => d.dag === w))
  const vroegst = open.map((d) => d.van!).sort()[0]
  return `${volgorde[0]} t/m ${volgorde[volgorde.length - 1]} open vanaf ${tijdNl(vroegst)} uur`
}

import { dagVan, dagenInMaand, minuten, nuInAmsterdam, plusDagen, type Moment } from './datum'
import type { AgendaItem, Openingstijden } from './types'
import { dagStand } from './uren'

const p2 = (n: number) => String(n).padStart(2, '0')

/** "the 2nd Wednesday of this month" -> date, or null when the month has none. */
export function nDeWeekdag(jaar: number, maand: number, weekdag: string, hoeveelste: string): string | null {
  const treffers: string[] = []
  for (let d = 1; d <= dagenInMaand(jaar, maand); d++) {
    const datum = `${jaar}-${p2(maand)}-${p2(d)}`
    if (dagVan(datum) === weekdag) treffers.push(datum)
  }
  return (hoeveelste === 'laatste' ? treffers.at(-1) : treffers[Number(hoeveelste) - 1]) ?? null
}

/** The next dates of an evening, from this moment on. An evening that ended is over. */
export function volgendeData(item: AgendaItem, aantal = 1, nu: Moment = nuInAmsterdam()): string[] {
  const voorbij = (datum: string) => {
    if (datum !== nu.datum) return datum < nu.datum
    const eind = item.eindigt ? minuten(item.eindigt) : 24 * 60
    return nu.minuten >= (eind <= minuten(item.begint) ? 24 * 60 : eind)
  }
  if (item.soort === 'eenmalig') return item.datum && !voorbij(item.datum) ? [item.datum] : []
  if (!item.weekdag || !item.hoeveelste) return []
  const uit: string[] = []
  let [jaar, maand] = nu.datum.split('-').map(Number)
  for (let i = 0; i < 26 && uit.length < aantal; i++) {
    if (!item.nietInMaanden?.includes(String(maand))) {
      const datum = nDeWeekdag(jaar, maand, item.weekdag, item.hoeveelste)
      if (datum && !voorbij(datum)) uit.push(datum)
    }
    if (++maand > 12) { maand = 1; jaar++ }
  }
  return uit
}

/** All coming evenings in date order; a monthly one shows its first date that is not a closed exception. */
export function komendeAgenda(items: AgendaItem[], o: Openingstijden, nu: Moment = nuInAmsterdam()) {
  return items
    .map((item) => {
      const data = volgendeData(item, 4, nu).filter((d) => !dagStand(o, d).uitzondering || dagStand(o, d).slot)
      return { item, datum: data[0], daarna: data.slice(1, 3) }
    })
    .filter((x): x is { item: AgendaItem; datum: string; daarna: string[] } => Boolean(x.datum))
    .sort((a, b) => a.datum.localeCompare(b.datum))
}

export const eindDatum = (datum: string, item: AgendaItem) =>
  item.eindigt && minuten(item.eindigt) <= minuten(item.begint) ? plusDagen(datum, 1) : datum

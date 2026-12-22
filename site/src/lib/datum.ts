/** Calendar maths in Amsterdam time. Dates travel as "YYYY-MM-DD" strings so no time zone can shift them. */
import type { Dag } from './types'

export const TZ = 'Europe/Amsterdam'
export const DAGEN: Dag[] = ['zondag', 'maandag', 'dinsdag', 'woensdag', 'donderdag', 'vrijdag', 'zaterdag']
export const WEEK: Dag[] = ['maandag', 'dinsdag', 'woensdag', 'donderdag', 'vrijdag', 'zaterdag', 'zondag']

export type Moment = { datum: string; minuten: number }

export function nuInAmsterdam(nu: Date = new Date()): Moment {
  const d: Record<string, string> = {}
  for (const p of new Intl.DateTimeFormat('en-GB', {
    timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
  }).formatToParts(nu)) d[p.type] = p.value
  return { datum: `${d.year}-${d.month}-${d.day}`, minuten: Number(d.hour) * 60 + Number(d.minute) }
}

const naarUtc = (datum: string) => new Date(`${datum}T12:00:00Z`)
export const plusDagen = (datum: string, n: number) => {
  const d = naarUtc(datum)
  d.setUTCDate(d.getUTCDate() + n)
  return d.toISOString().slice(0, 10)
}
export const dagVan = (datum: string): Dag => DAGEN[naarUtc(datum).getUTCDay()]
export const dagenInMaand = (jaar: number, maand: number) => new Date(Date.UTC(jaar, maand, 0)).getUTCDate()

export const schrijfDatum = (datum: string, opties: Intl.DateTimeFormatOptions = { weekday: 'long', day: 'numeric', month: 'long' }) =>
  new Intl.DateTimeFormat('nl-NL', { ...opties, timeZone: 'UTC' }).format(naarUtc(datum))

/** "10:30" -> 630 */
export const minuten = (tijd: string) => {
  const [u, m] = tijd.split(':').map(Number)
  return u * 60 + m
}
/** "10:30" -> "10.30", the Dutch way */
export const tijdNl = (tijd: string) => tijd.replace(':', '.')

/** The date value of a CMS date field (stored as an instant) read as an Amsterdam calendar day. */
export const kalenderdag = (waarde: string) => (waarde.length === 10 ? waarde : nuInAmsterdam(new Date(waarde)).datum)

/** UTC offset of Amsterdam on that day at noon, as "+01:00" or "+02:00" (for schema.org dates). */
export function offset(datum: string): string {
  const uur = Number(new Intl.DateTimeFormat('en-GB', { timeZone: TZ, hour: '2-digit', hourCycle: 'h23' }).format(naarUtc(datum)))
  return `+0${uur - 12}:00`
}

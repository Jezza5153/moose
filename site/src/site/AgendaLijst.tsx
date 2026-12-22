import { komendeAgenda } from '../lib/agenda'
import { schrijfDatum, tijdNl } from '../lib/datum'
import type { AgendaItem, Openingstijden } from '../lib/types'
import { Foto, hoofdletter } from './klein'

const hoeVaak: Record<string, string> = { '1': 'eerste', '2': 'tweede', '3': 'derde', '4': 'vierde', laatste: 'laatste' }

export function AgendaLijst({ items, uren, max = 50, niveau = 3 }: { items: AgendaItem[]; uren: Openingstijden; max?: number; niveau?: 2 | 3 }) {
  const komend = komendeAgenda(items, uren).slice(0, max)
  const H = `h${niveau}` as 'h2' | 'h3'
  if (!komend.length) return <p className="leeg">Er staat nu niets op de agenda. Aan de bar is altijd wel iets te beleven.</p>
  return (
    <ul className="avonden">
      {komend.map(({ item, datum, daarna }) => (
        <li key={item.slug} id={item.slug} className="avond">
          <time dateTime={datum} className="avond__datum"><span>{schrijfDatum(datum, { weekday: 'long' })}</span><b>{schrijfDatum(datum, { day: 'numeric' })}</b><span>{schrijfDatum(datum, { month: 'long' })}</span></time>
          <div>
            <H>{item.titel}</H>
            <p className="avond__wanneer">
              Vanaf {tijdNl(item.begint)} uur{item.gratis ? ', gratis toegang' : ''}
              {item.soort === 'maandelijks' && item.hoeveelste ? `. Elke ${hoeVaak[item.hoeveelste]} ${item.weekdag} van de maand` : ''}
            </p>
            <p>{item.samenvatting}{item.tekst ? ` ${item.tekst}` : ''}</p>
            {daarna.length ? <p className="avond__daarna">Daarna: {daarna.map((d) => schrijfDatum(d, { day: 'numeric', month: 'long' })).join(' en ')}</p> : null}
          </div>
          {item.foto ? <Foto foto={item.foto} sizes="(max-width: 760px) 100vw, 240px" className="avond__foto" /> : null}
          <span className="weg">{hoofdletter(schrijfDatum(datum))}</span>
        </li>
      ))}
    </ul>
  )
}

import Link from 'next/link'
import { haalInstellingen, haalKaart } from '../lib/inhoud'
import type { KaartSoort } from '../lib/types'
import { KaartSecties, sectieId } from './KaartBlad'
import { Foto, Hoeken, JsonLd, telLink } from './klein'
import { Paginakop } from './Paginakop'
import { ReserveerKnop } from './Reserveer'
import { kaartGegevens } from './seo'
import { VragenBlok } from './VragenBlok'

const SOORTEN: { soort: KaartSoort; titel: string }[] = [{ soort: 'lunch', titel: 'Lunch' }, { soort: 'diner', titel: 'Diner' }, { soort: 'dranken', titel: 'Dranken' }]

export async function KaartPagina({ soort, kop }: { soort: KaartSoort; kop: string }) {
  const [k, i] = await Promise.all([haalKaart(soort), haalInstellingen()])
  return (
    <>
      <Paginakop titel={kop} boven={k.ondertitel ?? undefined} tekst={k.intro ?? undefined} />
      <div className="vlak vlak--fluweel kaartvak kaartvak--heel">
        <nav className="plaatjes" aria-label="Kies een kaart">{SOORTEN.map((s) => <Link key={s.soort} href={`/${s.soort}`} aria-current={s.soort === soort ? 'page' : undefined}>{s.titel}</Link>)}</nav>
        <nav className="snel" aria-label="Naar een rubriek"><ul>{k.secties.map((s) => <li key={s.titel}><a href={`#${sectieId(s.titel)}`}>{s.titel}</a></li>)}</ul></nav>
        <article className="blad blad--heel">
          <Hoeken />
          {k.foto ? <div className="blad__foto"><Foto foto={k.foto} sizes="(max-width: 760px) 90vw, 920px" eerst /></div> : null}
          <h2 className="weg">{SOORTEN.find((s) => s.soort === soort)!.titel}kaart</h2>
          <KaartSecties secties={k.secties} />
          {k.notities.length ? <div className="blad__notities">{k.notities.map((n) => <p key={n}>{n}</p>)}</div> : null}
        </article>
        <div className="knoppen knoppen--midden"><ReserveerKnop id={i.boekeerlijkId} /><a className="belink" href={telLink(i.telefoon)}>of bel {i.telefoon}</a></div>
      </div>
      <VragenBlok op={soort} />
      <JsonLd data={kaartGegevens(k, `/${soort}`)} />
    </>
  )
}

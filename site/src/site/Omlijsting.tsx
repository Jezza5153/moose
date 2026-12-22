import Link from 'next/link'
import type { EigenPagina } from '../lib/inhoud'
import type { Instellingen, Openingstijden } from '../lib/types'
import { weekInEenZin } from '../lib/uren'
import { hoofdletter, telLink } from './klein'
import { MobielMenu } from './MobielMenu'
import { ReserveerKnop } from './Reserveer'
import { NuOpen } from './Uren'

export const MENU = [
  { titel: 'Lunch', pad: '/lunch' }, { titel: 'Diner', pad: '/diner' }, { titel: 'Dranken', pad: '/dranken' },
  { titel: 'Ons verhaal', pad: '/verhaal' }, { titel: 'Agenda', pad: '/agenda' }, { titel: 'Contact', pad: '/contact' },
]
/** Gold on bordeaux, bordeaux on paper; or Kim's own upload. */
export function Merk({ i, klasse, soort = 'liggend' }: { i: Instellingen; klasse: string; soort?: 'liggend' | 'staand' }) {
  const nr = i.logo === '3' ? '3' : soort === 'liggend' ? (i.logo === '1' ? '1' : '2') : '1'
  const maat = { '1': [983, 410], '2': [1229, 320], '3': [1111, 400] }[nr] as [number, number]
  // eslint-disable-next-line @next/next/no-img-element -- a small SVG, nothing for the image service to improve
  return i.eigenLogo ? <img className={klasse} src={i.eigenLogo.url} alt={`${i.naam}, ${i.ondertitel}`} width={i.eigenLogo.width} height={i.eigenLogo.height} />
    // eslint-disable-next-line @next/next/no-img-element
    : <img className={klasse} data-logo={nr} src={`/merk/logo-${nr}-goud.svg`} alt={`${i.naam}, ${i.ondertitel}`} width={maat[0]} height={maat[1]} />
}

export function KopVanDeSite({ i }: { i: Instellingen }) {
  const a = i.aankondiging
  return (
    <>
      <a className="sla-over" href="#inhoud">Direct naar de inhoud</a>
      {a?.tonen && a.tekst ? <p className="mededeling">{a.link ? <a href={a.link}>{a.tekst}</a> : a.tekst}</p> : null}
      <header className="balk">
        <div className="balk__in">
          <Link className="balk__merk" href="/"><Merk i={i} klasse="balk__logo" /></Link>
          <MobielMenu items={MENU}>
            <ReserveerKnop id={i.boekeerlijkId} className="knop knop--goud menu__knop" />
          </MobielMenu>
          <ReserveerKnop id={i.boekeerlijkId} className="knop knop--goud balk__knop">Reserveer</ReserveerKnop>
        </div>
      </header>
    </>
  )
}

export function VoetVanDeSite({ i, uren, paginas }: { i: Instellingen; uren: Openingstijden; paginas: EigenPagina[] }) {
  return (
    <footer className="voet">
      <div className="voet__draperie" aria-hidden="true" />
      <div className="voet__in">
        <div className="voet__merk">
          <Merk i={i} klasse="voet__logo" soort="staand" />
          <p>{i.omschrijving}</p>
        </div>
        <address>
          <h2>Langskomen</h2>
          <p>{i.straat}<br />{i.postcode} {i.plaats}<br /><a href={i.kaartUrl} target="_blank" rel="noopener">Plan uw route</a></p>
          <NuOpen uren={uren} rust={hoofdletter(weekInEenZin(uren))} />
        </address>
        <div>
          <h2>Contact</h2>
          <p><a href={telLink(i.telefoon)}>{i.telefoon}</a><br /><a href={`mailto:${i.email}`}>{i.email}</a></p>
          <p>{i.instagram ? <a href={i.instagram} target="_blank" rel="noopener">Instagram</a> : null}{i.instagram && i.facebook ? <br /> : null}{i.facebook ? <a href={i.facebook} target="_blank" rel="noopener">Facebook</a> : null}</p>
        </div>
        <nav aria-label="Meer">
          <h2>Meer</h2>
          <ul>
            <li><Link href="/reserveren">Reserveren</Link></li>
            <li><Link href="/nieuws">Nieuws</Link></li>
            <li><Link href="/nieuwsbrief">Nieuwsbrief</Link></li>
            <li><Link href="/vacatures">Werken bij</Link></li>
            <li><Link href="/en" lang="en" hrefLang="en">In English</Link></li>
            {paginas.filter((p) => p.inMenu).map((p) => <li key={p.slug}><Link href={`/${p.slug}`}>{p.titel}</Link></li>)}
          </ul>
        </nav>
      </div>
      <p className="voet__klein">© {new Date().getFullYear()} {i.naam} <span aria-hidden="true">◆</span> <Link href="/privacy">Privacy</Link></p>
    </footer>
  )
}

/** On a phone the three things people come for stay under the thumb. */
export const Duimbalk = ({ i }: { i: Instellingen }) => (
  <div className="duimbalk" role="group" aria-label="Snel naar">
    <a href={telLink(i.telefoon)}>Bel</a>
    <Link href="/lunch">Kaart</Link>
    <ReserveerKnop id={i.boekeerlijkId} className="duimbalk__goud">Reserveer</ReserveerKnop>
  </div>
)

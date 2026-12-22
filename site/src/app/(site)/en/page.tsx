import type { Metadata } from 'next'
import { euro } from '../../../lib/geld'
import { haalInstellingen, haalKaart, haalOpeningstijden } from '../../../lib/inhoud'
import type { Dag } from '../../../lib/types'
import { weekRijen } from '../../../lib/uren'
import { Hoeken, telLink } from '../../../site/klein'
import { Paginakop } from '../../../site/Paginakop'
import { ReserveerKnop } from '../../../site/Reserveer'
import { meta } from '../../../site/seo'

export const generateMetadata = (): Metadata => {
  const m = meta({ titel: 'Lunch, drinks & dinner in Amersfoort | Lazy Louis', omschrijving: 'Grand café and restaurant in the centre of Amersfoort since 1991. Lunch, drinks and dinner: satay, spareribs, burgers and Dutch beers. Book online.' }, '/en')
  return { ...m, openGraph: { ...m.openGraph, locale: 'en_GB' } }
}

const DAYS: Record<Dag, string> = { maandag: 'Monday', dinsdag: 'Tuesday', woensdag: 'Wednesday', donderdag: 'Thursday', vrijdag: 'Friday', zaterdag: 'Saturday', zondag: 'Sunday' }
/** English words for a few house favourites. Prices come from the live menu; a dish that leaves the menu leaves this page too. */
const DISHES: Record<string, string> = {
  'Saté Lazy Louis': 'A giant chicken or pork tenderloin skewer with peanut sauce, pickles, prawn crackers, and fries or rice. World famous in all of Amersfoort',
  'Mr. Armstrong’s Spareribs': '500 grams of tender spareribs with salad, garlic sauce and fries',
  'McLazy Burger': '200 gram beef burger on a brioche bun with cheddar, bacon jam and fries',
  'Oh Deer': 'Venison stew with red cabbage, baby potatoes, sprouts, bacon and mushrooms',
  'Is it Rendang?': 'Vegan jackfruit rendang with pickled cucumber and rice',
  'Lazy’s 12-uurtje': 'The Dutch lunch classic: a cup of soup, a small ham and egg on bread, and a beef croquette',
}

export default async function English() {
  const [i, uren, lunch, diner] = await Promise.all([haalInstellingen(), haalOpeningstijden(), haalKaart('lunch'), haalKaart('diner')])
  const alles = [...diner.secties, ...lunch.secties].flatMap((s) => s.gerechten)
  const dishes = Object.entries(DISHES).flatMap(([naam, uitleg]) => {
    const g = alles.find((x) => x.naam === naam)
    return g && typeof g.prijs === 'number' ? [{ naam, uitleg, prijs: g.prijs }] : []
  })
  return (
    <div lang="en">
      <Paginakop titel="Lunch, drinks and dinner in the centre of Amersfoort" boven="Welcome" tekst="Lazy Louis is a grand café and restaurant in two old houses on the Arnhemsestraat. A long bar on one side, laid tables on the other. Since 1991.">
        <div className="knoppen knoppen--midden paginakop__knoppen"><ReserveerKnop id={i.boekeerlijkId}>Book a table</ReserveerKnop><a className="belink" href={telLink(i.telefoon)}>or call {telLink(i.telefoon).slice(4).replace(/^\+31(\d\d)(\d{3})(\d\d)(\d\d)$/, '+31 $1 $2 $3 $4')}</a></div>
      </Paginakop>
      <section className="vlak vlak--fluweel kaartvak">
        <article className="blad"><Hoeken />
          <h2 className="kop__titel engels__kop">What to order</h2>
          <ul className="engels">{dishes.map((d) => <li key={d.naam} className="gerecht"><div className="gerecht__regel"><h3 lang="nl">{d.naam}</h3><span className="stippels" aria-hidden="true" /><span className="prijs">€ {euro(d.prijs)}</span></div><p className="gerecht__tekst">{d.uitleg}</p></li>)}</ul>
          <p className="blad__onder">This is a small selection. The full menu is in Dutch: <a href="/lunch">lunch</a>, <a href="/diner">dinner</a> and <a href="/dranken">drinks</a>. Our staff will gladly help you choose. Please tell us about any allergies.</p>
        </article>
      </section>
      <section className="vlak">
        <div className="tweeluik tweeluik--boven">
          <div className="rijk">
            <h2>Good to know</h2>
            <h3>Can I eat here, or is it just a bar?</h3><p>Both. Have lunch or dinner in the restaurant, or walk into the café for coffee, beer or wine.</p>
            <h3>Do I need a reservation?</h3><p>For lunch and dinner we recommend it. For drinks, just walk in. Tables on the terrace cannot be booked.</p>
            <h3>Where are you?</h3><p>{i.straat}, {i.postcode} {i.plaats}, close to the Tower of Our Lady. <a href={i.kaartUrl} target="_blank" rel="noopener">Get directions</a></p>
          </div>
          <div className="bord"><i className="schroef" /><i className="schroef" /><i className="schroef" /><i className="schroef" /><h3>Opening hours</h3>
            <table><tbody>{weekRijen(uren).map((r) => <tr key={r.dag} data-dicht={r.gesloten || undefined}><th scope="row">{DAYS[r.dag]}</th><td>{r.gesloten ? 'Closed' : r.uren.replace(/\./g, ':')}{r.beperkt ? <small>first and last of the month</small> : null}</td></tr>)}</tbody></table>
            <p className="bord__zondag">Different hours may apply on holidays. The <a href="/contact">contact page</a> always has the latest.</p></div>
        </div>
      </section>
    </div>
  )
}

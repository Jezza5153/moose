import { haalInstellingen, haalOpeningstijden, haalStartpagina } from '../../../lib/inhoud'
import { telLink } from '../../../site/klein'
import { OpeningstijdenBord } from '../../../site/Openingstijden'
import { Paginakop } from '../../../site/Paginakop'
import { VragenBlok } from '../../../site/VragenBlok'
import { meta } from '../../../site/seo'

export const generateMetadata = () => meta({ titel: 'Tafel reserveren voor lunch of diner | Lazy Louis', omschrijving: 'Reserveer online een tafel voor lunch of diner bij Lazy Louis in Amersfoort. Voor een drankje in het café of op het terras hoeft u niet te reserveren.' }, '/reserveren')

export default async function Reserveren() {
  const [i, p, uren] = await Promise.all([haalInstellingen(), haalStartpagina(), haalOpeningstijden()])
  return (
    <>
      <Paginakop titel="Reserveer een tafel" boven="Van harte welkom" />
      <section className="vlak vlak--chesterfield">
        <div className="tweeluik tweeluik--smal tweeluik--boven">
          <div className="boekkolom">
            <div className="boeken">
              {i.boekeerlijkId ? (
                <iframe src={`https://www.boekeerlijk.nl/widget?restaurantId=${encodeURIComponent(i.boekeerlijkId)}`} title="Reserveren bij Lazy Louis" loading="lazy" allow="payment" />
              ) : (
                <p className="paneel">Bel ons om te reserveren: <a href={telLink(i.telefoon)}>{i.telefoon}</a></p>
              )}
            </div>
            <div className="paneel">
              <h2>Goed om te weten</h2>
              <ul className="regels">{p.reserverenRegels.map((r) => <li key={r}>{r}</li>)}<li>Liever even bellen, of komt u met een grote groep? <a href={telLink(i.telefoon)}>{i.telefoon}</a></li></ul>
              {i.boekeerlijkUrl ? <p className="klein">Ziet u het reserveerscherm niet? <a href={i.boekeerlijkUrl} target="_blank" rel="noopener">Open het in een nieuw venster</a>.</p> : null}
            </div>
          </div>
          <OpeningstijdenBord uren={uren} />
        </div>
      </section>
      <VragenBlok op="reserveren" />
    </>
  )
}

import { haalInstellingen, haalOpeningstijden } from '../../../lib/inhoud'
import { foto } from '../../../content/fotos'
import { Foto, telLink } from '../../../site/klein'
import { OpeningstijdenBord } from '../../../site/Openingstijden'
import { Paginakop } from '../../../site/Paginakop'
import { ReserveerKnop } from '../../../site/Reserveer'
import { VragenBlok } from '../../../site/VragenBlok'
import { meta } from '../../../site/seo'

export const generateMetadata = () => meta({ titel: 'Contact, route en openingstijden | Lazy Louis Amersfoort', omschrijving: 'Lazy Louis vindt u aan de Arnhemsestraat 1-3 in Amersfoort. Openingstijden, telefoon 033 461 36 38, route, parkeren en antwoord op veelgestelde vragen.' }, '/contact')

export default async function Contact() {
  const [i, uren] = await Promise.all([haalInstellingen(), haalOpeningstijden()])
  return (
    <>
      <Paginakop titel="Route, openingstijden en contact" boven="Tot ziens aan de bar" />
      <section className="vlak">
        <div className="tweeluik">
          <div className="gegevens">
            <address>
              <p className="gegevens__adres">{i.straat}<br />{i.postcode} {i.plaats}</p>
              <p>{i.nabij}</p>
              <dl>
                <dt>Telefoon</dt><dd><a href={telLink(i.telefoon)}>{i.telefoon}</a></dd>
                <dt>E-mail</dt><dd><a href={`mailto:${i.email}`}>{i.email}</a></dd>
                {i.instagram ? <><dt>Instagram</dt><dd><a href={i.instagram} target="_blank" rel="noopener">{i.instagram.replace(/^https?:\/\/(www\.)?instagram\.com\/|\/$/g, '@').replace(/@$/, '')}</a></dd></> : null}
                {i.facebook ? <><dt>Facebook</dt><dd><a href={i.facebook} target="_blank" rel="noopener">{i.facebook.replace(/^https?:\/\/(www\.)?facebook\.com\/|\/$/g, '')}</a></dd></> : null}
              </dl>
            </address>
            <div className="knoppen"><a className="knop knop--bordeaux" href={i.kaartUrl} target="_blank" rel="noopener">Plan uw route</a><ReserveerKnop id={i.boekeerlijkId} className="knop knop--lijn-donker" /></div>
            <figure className="lijst"><Foto foto={foto('de-bar')} sizes="(max-width: 900px) 100vw, 560px" /></figure>
          </div>
          <OpeningstijdenBord uren={uren} />
        </div>
        <p className="buiten">Garages en tarieven staan bij <a href="https://www.tijdvooramersfoort.nl/nl/winkelen/praktische-info" target="_blank" rel="noopener">Tijd voor Amersfoort</a>.</p>
      </section>
      <VragenBlok op="contact" />
    </>
  )
}

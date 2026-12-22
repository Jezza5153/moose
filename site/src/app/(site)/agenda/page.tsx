import { haalAgenda, haalInstellingen, haalOpeningstijden } from '../../../lib/inhoud'
import { nuInAmsterdam, schrijfDatum } from '../../../lib/datum'
import { openZondagen } from '../../../lib/uren'
import { AgendaLijst } from '../../../site/AgendaLijst'
import { JsonLd } from '../../../site/klein'
import { NieuwsbriefFormulier } from '../../../site/NieuwsbriefFormulier'
import { Paginakop } from '../../../site/Paginakop'
import { agendaGegevens, meta } from '../../../site/seo'

export const generateMetadata = () => meta({ titel: 'Agenda: Lazy Louis Lounge en open zondagen | Amersfoort', omschrijving: 'Wat er te doen is bij Lazy Louis: de Lounge voor 55-plussers op elke tweede woensdag, de open zondagen en onze thema-avonden in Amersfoort.' }, '/agenda')

export default async function Agenda() {
  const [agenda, uren, i] = await Promise.all([haalAgenda(), haalOpeningstijden(), haalInstellingen()])
  const gegevens = agendaGegevens(agenda, uren, i)
  return (
    <>
      <Paginakop titel="Wat er te doen is" boven="Wat er speelt" />
      <section className="vlak"><AgendaLijst items={agenda} uren={uren} niveau={2} />
        {uren.zondagenBeperkt ? <div className="zondagen"><h2>Open op zondag</h2><p>Op de eerste en de laatste zondag van de maand zijn wij open van 12.00 tot 17.00 uur. De eerstvolgende keren:</p><ul>{openZondagen(uren, nuInAmsterdam().datum, 6).map((z) => <li key={z}><time dateTime={z}>{schrijfDatum(z, { day: 'numeric', month: 'long' })}</time></li>)}</ul></div> : null}</section>
      <section className="vlak vlak--creme"><div className="briefvak"><h2 className="kop__titel">Een avond niet missen?</h2><p className="kop__onder">Dan sturen we u ongeveer eens per maand een mail.</p><NieuwsbriefFormulier bron="agenda" /></div></section>
      {gegevens.length ? <JsonLd data={gegevens} /> : null}
    </>
  )
}

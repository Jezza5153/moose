import Link from 'next/link'
import { schrijfDatum } from '../../../lib/datum'
import { haalNieuws } from '../../../lib/inhoud'
import { Foto } from '../../../site/klein'
import { Paginakop } from '../../../site/Paginakop'
import { meta } from '../../../site/seo'

export const generateMetadata = () => meta({ titel: 'Nieuws van Lazy Louis | Grand Café & Restaurant', omschrijving: 'Nieuwe gerechten, seizoensbieren, aangepaste openingstijden en avonden bij Lazy Louis aan de Arnhemsestraat in Amersfoort.' }, '/nieuws')

export default async function Nieuws() {
  const berichten = await haalNieuws()
  return (
    <>
      <Paginakop titel="Nieuws uit de Arnhemsestraat" boven="Van achter de bar" />
      <section className="vlak">
        {berichten.length ? (
          <ul className="berichten">{berichten.map((n) => (
            <li key={n.slug}>{n.foto ? <Foto foto={n.foto} sizes="(max-width: 760px) 100vw, 280px" /> : null}<div><time dateTime={n.datum}>{schrijfDatum(n.datum, { day: 'numeric', month: 'long', year: 'numeric' })}</time><h2><Link href={`/nieuws/${n.slug}`}>{n.titel}</Link></h2><p>{n.samenvatting}</p></div></li>
          ))}</ul>
        ) : <p className="leeg">Nog geen nieuws. Dat is ook wel eens rustig.</p>}
      </section>
    </>
  )
}

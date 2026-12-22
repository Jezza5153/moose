import { haalVacatures, haalVacaturesPagina } from '../../../lib/inhoud'
import { Hoeken } from '../../../site/klein'
import { Paginakop } from '../../../site/Paginakop'
import { meta } from '../../../site/seo'

export const generateMetadata = () => meta({ titel: 'Vacatures horeca in Amersfoort centrum | Lazy Louis', omschrijving: 'Werken in het centrum van Amersfoort? Bekijk de vacatures in de bediening en de keuken van Lazy Louis en mail ons je motivatie en cv.' }, '/vacatures')

export default async function Vacatures() {
  const [lijst, p] = await Promise.all([haalVacatures(), haalVacaturesPagina()])
  return (
    <>
      <Paginakop titel="Werken bij Lazy Louis" boven="Personeel gevraagd" tekst={p.intro} />
      <section className="vlak">
        {lijst.length ? <div className="banen">{lijst.map((v) => (
          <article key={v.titel} className="baan"><Hoeken /><h2>{v.titel}</h2><p className="baan__uren">{v.uren}</p><p>{v.tekst}</p>{v.aanbod.length ? <><h3>Wat je krijgt</h3><ul className="regels">{v.aanbod.map((a) => <li key={a}>{a}</li>)}</ul></> : null}</article>
        ))}</div> : <p className="leeg">Op dit moment zijn we compleet. Een open sollicitatie mag altijd.</p>}
        <p className="solliciteer">Interesse? Mail je motivatie en cv naar {p.contactNaam}: <a href={`mailto:${p.contactEmail}`}>{p.contactEmail}</a></p>
      </section>
    </>
  )
}

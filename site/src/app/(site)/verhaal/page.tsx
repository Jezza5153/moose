import { haalStartpagina, haalVerhaal } from '../../../lib/inhoud'
import { Alineas, Foto, Hoeken, Kop } from '../../../site/klein'
import { Paginakop } from '../../../site/Paginakop'
import { VragenBlok } from '../../../site/VragenBlok'
import { meta } from '../../../site/seo'

export const generateMetadata = async () => meta((await haalVerhaal()).seo, '/verhaal')

export default async function Verhaal() {
  const [v, { fotos }] = await Promise.all([haalVerhaal(), haalStartpagina()])
  return (
    <>
      <Paginakop titel={v.titel} boven="Sinds 1991 in Amersfoort" />
      <section className="vlak">
        <div className="tweeluik">
          <div className="lees lees--groot"><Alineas tekst={v.intro} /></div>
          <figure className="lijst"><Foto foto={v.foto} sizes="(max-width: 900px) 100vw, 520px" eerst /></figure>
        </div>
        {v.kroniek.length ? (
          <div className="kroniekvak">
            <Kop titel="Door de jaren heen" />
            <ol className="kroniek">{v.kroniek.map((k) => <li key={k.jaar + k.titel}><span className="kroniek__jaar">{k.jaar}</span><h3>{k.titel}</h3><p>{k.tekst}</p></li>)}</ol>
          </div>
        ) : null}
      </section>
      <section className="vlak vlak--chesterfield" aria-labelledby="brood-t">
        <div className="brood"><Hoeken /><h2 id="brood-t">{v.broodTitel}</h2><Alineas tekst={v.broodTekst} /><p className="brood__naam">Herman Brood, tekening aan de muur</p></div>
      </section>
      <section className="vlak" aria-labelledby="weetjes-t">
        <Kop id="weetjes-t" boven="Bij ons binnen" titel="Kijkt u gerust even rond" midden />
        <div className="weetjes">
          {v.weetjes.map((w) => <article key={w.titel}>{w.foto ? <figure className="lijst"><Foto foto={w.foto} sizes="(max-width: 760px) 100vw, 360px" /></figure> : null}<h3>{w.titel}</h3><p>{w.tekst}</p></article>)}
        </div>
        {fotos.length ? <div className="strook" role="group" aria-label="Foto’s van de zaak">{fotos.map((f) => <Foto key={f.url} foto={f} sizes="(max-width: 760px) 70vw, 300px" />)}</div> : null}
      </section>
      <VragenBlok op="verhaal" />
    </>
  )
}

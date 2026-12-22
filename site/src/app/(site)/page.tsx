import Link from 'next/link'
import { haalAgenda, haalInstellingen, haalKaart, haalNieuws, haalOpeningstijden, haalStartpagina } from '../../lib/inhoud'
import type { Gerecht, KaartSectie } from '../../lib/types'
import { weekInEenZin } from '../../lib/uren'
import { AgendaLijst } from '../../site/AgendaLijst'
import { KaartSecties } from '../../site/KaartBlad'
import { Alineas, Foto, Hoeken, Kop, Sierlijn, hoofdletter, telLink } from '../../site/klein'
import { NaamInGoud } from '../../site/NaamInGoud'
import { NieuwsbriefFormulier } from '../../site/NieuwsbriefFormulier'
import { OpeningstijdenBord } from '../../site/Openingstijden'
import { ReserveerKnop } from '../../site/Reserveer'
import { VragenBlok } from '../../site/VragenBlok'
import { meta } from '../../site/seo'
import { NuOpen } from '../../site/Uren'

export const generateMetadata = async () => meta((await haalStartpagina()).seo, '/')

export default async function Startpagina() {
  const [i, p, uren, lunch, diner, agenda, nieuws] = await Promise.all([haalInstellingen(), haalStartpagina(), haalOpeningstijden(), haalKaart('lunch'), haalKaart('diner'), haalAgenda(), haalNieuws()])
  const favorieten = (secties: KaartSectie[], niet: Gerecht[] = []) => secties.flatMap((s) => s.gerechten).filter((g) => g.favoriet && !niet.some((n) => n.naam === g.naam)).slice(0, 6)
  const avond = favorieten(diner.secties)
  const middag = favorieten(lunch.secties, avond)
  return (
    <>
      <section className="hero" aria-label="Welkom">
        <div className="raam">
          <h1 className="raam__sier">
            <span className="weg">{i.naam}, grand café en restaurant in hartje {i.plaats}</span>
            <NaamInGoud ondertitel={i.ondertitel} />
          </h1>
          <div className="raam__uitzicht">
            <Foto foto={p.heroFoto} sizes="(max-width: 1100px) 100vw, 1040px" className="raam__foto" eerst />
            <div className="gordijn gordijn--links" aria-hidden="true" />
            <div className="gordijn gordijn--rechts" aria-hidden="true" />
            <div className="draperie" aria-hidden="true" />
          </div>
        </div>
        <div className="dorpel">
          <div className="dorpel__knoppen">
            <ReserveerKnop id={i.boekeerlijkId} />
            <a className="knop knop--lijn" href="#kaart">Bekijk de kaart</a>
          </div>
          <NuOpen uren={uren} rust={hoofdletter(weekInEenZin(uren))} />
          <p className="dorpel__tekst">{p.heroTekst}</p>
        </div>
      </section>

      <section className="vlak deuren" aria-labelledby="deuren-t">
        <Kop id="deuren-t" boven="Eten en drinken" titel={p.deurenTitel} onder={p.deurenTekst} midden />
        <div className="deuren__rij">
          {p.deuren.map((d) => (
            <article key={d.titel} className="deur">
              <div className="deur__foto"><Foto foto={d.foto} sizes="(max-width: 760px) 100vw, 380px" /></div>
              <h3><Link href={d.link}>{d.titel}</Link></h3>
              <p>{d.tekst}</p>
              <span className="deur__link" aria-hidden="true">{d.linkTekst}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="vlak vlak--fluweel kaartvak" id="kaart" aria-labelledby="kaart-t">
        <Kop id="kaart-t" boven="Aan tafel" titel="De kaart" onder="Onze huisfavorieten. De hele kaart vindt u achter de koperen plaatjes." midden />
        <nav className="plaatjes plaatjes--koper" aria-label="Alle kaarten">{[lunch, diner].map((k) => <Link key={k.soort} href={`/${k.soort}`}>{k.titel}</Link>)}<Link href="/dranken">Dranken</Link></nav>
        <div className="blad blad--kort"><Hoeken /><KaartSecties secties={[{ titel: 'Bij de lunch', gerechten: middag }, { titel: 'Bij het diner', gerechten: avond }].filter((s) => s.gerechten.length)} />
          <p className="blad__onder"><abbr title="Vegetarisch, of kan vegetarisch">*</abbr> vegetarisch, of op verzoek vegetarisch te bereiden</p></div>
      </section>

      <section className="vlak verhaalvak" aria-labelledby="verhaal-t">
        <div className="tweeluik">
          <div>
            <Kop id="verhaal-t" boven={`Sinds ${i.sinds}`} titel={p.verhaalTitel} />
            <div className="lees"><Alineas tekst={p.verhaalTekst} /></div>
            <Link className="knop knop--bordeaux" href="/verhaal">Lees het hele verhaal</Link>
          </div>
          <figure className="lijst"><Foto foto={p.verhaalFoto} sizes="(max-width: 900px) 100vw, 520px" /></figure>
        </div>
        {p.fotos.length ? <div className="strook" role="group" aria-label="Foto’s van de zaak">{p.fotos.map((f) => <Foto key={f.url} foto={f} sizes="(max-width: 760px) 70vw, 300px" />)}</div> : null}
      </section>

      <section className="vlak vlak--chesterfield" id="reserveren" aria-labelledby="res-t">
        <div className="tweeluik tweeluik--smal">
          <div className="paneel">
            <Kop id="res-t" boven="Van harte welkom" titel={p.reserverenTitel} />
            <ul className="regels">{p.reserverenRegels.map((r) => <li key={r}>{r}</li>)}</ul>
            <div className="knoppen"><ReserveerKnop id={i.boekeerlijkId} /><a className="belink" href={telLink(i.telefoon)}>of bel {i.telefoon}</a></div>
          </div>
          <OpeningstijdenBord uren={uren} />
        </div>
      </section>

      <section className="vlak" aria-labelledby="avonden-t">
        <Kop id="avonden-t" boven="Wat er speelt" titel={p.avondenTitel} onder={p.avondenTekst} midden />
        <AgendaLijst items={agenda} uren={uren} max={3} />
        {nieuws[0] ? <p className="nieuwsregel"><span>Nieuws</span> <Link href={`/nieuws/${nieuws[0].slug}`}>{nieuws[0].titel}</Link></p> : null}
      </section>

      <VragenBlok op="start" titel="Goed om te weten" />

      <section className="vlak vlak--creme" aria-labelledby="brief-t">
        <div className="briefvak"><Kop id="brief-t" boven="Blijf op de hoogte" titel="Post van Lazy Louis" onder="Een nieuwe kaart, een bijzonder bier of een avond die u niet wilt missen. U leest het als eerste." midden /><NieuwsbriefFormulier bron="startpagina" /></div>
        <Sierlijn midden />
      </section>
    </>
  )
}

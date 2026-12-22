import { haalInstellingen } from '../../../lib/inhoud'
import { Paginakop } from '../../../site/Paginakop'
import { meta } from '../../../site/seo'

export const generateMetadata = () => meta({ titel: 'Privacy | Lazy Louis Amersfoort', omschrijving: 'Welke gegevens Lazy Louis van u bewaart, waarom, hoe lang en hoe u ze laat verwijderen. In gewone taal.' }, '/privacy')

export default async function Privacy() {
  const i = await haalInstellingen()
  return (
    <>
      <Paginakop titel="Uw gegevens" boven="In gewone taal" />
      <article className="vlak artikel rijk">
        <p>{i.naam}, {i.straat}, {i.postcode} {i.plaats}, gaat over de gegevens op deze site. Vragen? Mail naar <a href={`mailto:${i.email}`}>{i.email}</a> of bel {i.telefoon}.</p>
        <h2>Als u alleen rondkijkt</h2>
        <p>Dan houden wij niets van u bij. Deze site plaatst geen volgcookies en gebruikt geen advertenties of bezoekersprofielen. Onze hostingpartij Vercel verwerkt wel kort technische gegevens, zoals uw IP-adres, om de site te laten werken en te beveiligen.</p>
        <h2>Als u reserveert</h2>
        <p>Reserveren gaat via BoekEerlijk, ons reserveringssysteem. Uw naam, contactgegevens, het aantal gasten en wat u er zelf bij schrijft (bijvoorbeeld een allergie) gebruiken wij alleen voor uw bezoek. Het reserveerscherm wordt pas geladen als u het opent. BoekEerlijk legt in zijn eigen <a href="https://www.boekeerlijk.nl/privacybeleid" target="_blank" rel="noopener">privacybeleid</a> uit hoe het met die gegevens omgaat.</p>
        <h2>Als u de nieuwsbrief krijgt</h2>
        <p>Wij bewaren uw e-mailadres, uw voornaam als u die invult, en wanneer u zich heeft aangemeld en dat heeft bevestigd. Wij gebruiken ze alleen om u ongeveer één keer per maand te mailen, omdat u daar toestemming voor gaf. De mail gaat de deur uit via Resend. Wij volgen niet of u de mail opent of waarop u klikt.</p>
        <p>Onder elke mail staat een link om u uit te schrijven. Uw adres blijft dan alleen op de lijst van mensen die wij niet meer mailen. Wilt u helemaal verwijderd worden, laat het ons weten. Aanmeldingen die niet zijn bevestigd, verwijderen wij na 30 dagen.</p>
        <h2>Als u solliciteert</h2>
        <p>Uw brief en cv gebruiken wij alleen voor de sollicitatie. Uiterlijk vier weken nadat de vacature is vervuld, verwijderen wij ze, tenzij u het goed vindt dat wij ze langer bewaren.</p>
        <h2>Uw rechten</h2>
        <p>U mag altijd vragen welke gegevens wij van u hebben, ze laten verbeteren of laten verwijderen. Wij reageren binnen een maand. Komen wij er samen niet uit, dan kunt u een klacht indienen bij de <a href="https://autoriteitpersoonsgegevens.nl" target="_blank" rel="noopener">Autoriteit Persoonsgegevens</a>.</p>
      </article>
    </>
  )
}

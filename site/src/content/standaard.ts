/**
 * The site's starting content. It is what the CMS is filled with on day one, and what the pages show
 * when no database is connected (so a preview deployment works without any setup).
 * Facts come from lazylouis.nl and interviews; nothing here is invented.
 */
import type { AgendaItem, Instellingen, Nieuwsbericht, Openingstijden, RijkeTekst, Startpagina, Vacature, VacaturesPagina, Verhaal } from '../lib/types'
import { foto } from './fotos'

type Knoop = Record<string, unknown>
const tekst = (t: string, format = 0): Knoop => ({ type: 'text', text: t, format, detail: 0, mode: 'normal', style: '', version: 1 })
const blok = (type: string, children: Knoop[], extra: Knoop = {}): Knoop => ({ type, children, direction: 'ltr', format: '', indent: 0, version: 1, ...extra })
/** Plain paragraphs, "## " headings and "- " lists to the rich-text format of the editor. */
export function rijk(...regels: string[]): RijkeTekst {
  const children: Knoop[] = []
  let lijst: Knoop[] = []
  const sluit = () => {
    if (lijst.length) children.push(blok('list', lijst, { listType: 'bullet', start: 1, tag: 'ul' }))
    lijst = []
  }
  for (const r of regels) {
    if (r.startsWith('- ')) { lijst.push(blok('listitem', [tekst(r.slice(2))], { value: lijst.length + 1 })); continue }
    sluit()
    if (r.startsWith('## ')) children.push(blok('heading', [tekst(r.slice(3))], { tag: 'h2' }))
    else children.push(blok('paragraph', [tekst(r)], { textFormat: 0, textStyle: '' }))
  }
  sluit()
  return { root: blok('root', children) }
}

export const instellingen: Instellingen = {
  naam: 'Lazy Louis',
  ondertitel: 'Grand Café & Eethuys',
  sinds: 1991,
  omschrijving: 'Grand café en restaurant in twee monumentale panden in hartje Amersfoort. Koffie, lunch, borrel en diner, sinds 1991.',
  telefoon: '033 461 36 38',
  email: 'info@lazylouis.nl',
  straat: 'Arnhemsestraat 1-3',
  postcode: '3811 LE',
  plaats: 'Amersfoort',
  nabij: 'Vlak bij de Onze Lieve Vrouwetoren',
  kaartUrl: 'https://www.google.com/maps/search/?api=1&query=Lazy+Louis+Arnhemsestraat+1-3+Amersfoort',
  instagram: 'https://www.instagram.com/lazylouis_amersfoort/',
  facebook: 'https://www.facebook.com/lazylouiscafe/',
  boekeerlijkId: 'lazy-louis-c9de33',
  boekeerlijkUrl: 'https://www.boekeerlijk.nl/reserveer/lazy-louis',
  logo: '2',
  eigenLogo: null,
  aankondiging: { tonen: false, tekst: '', link: '' },
}

export const openingstijden: Openingstijden = {
  dagen: [
    { dag: 'maandag', open: false },
    { dag: 'dinsdag', open: true, van: '10:30', tot: '22:00' },
    { dag: 'woensdag', open: true, van: '10:30', tot: '22:00' },
    { dag: 'donderdag', open: true, van: '10:30', tot: '23:00' },
    { dag: 'vrijdag', open: true, van: '10:30', tot: '23:00' },
    { dag: 'zaterdag', open: true, van: '10:30', tot: '23:00' },
    { dag: 'zondag', open: true, van: '12:00', tot: '17:00' },
  ],
  zondagenBeperkt: true,
  // From Kim's own holiday poster on lazylouis.nl, 5 December 2026.
  uitzonderingen: [
    { van: '2026-12-20', tot: '2026-12-21', open: true, opent: '12:00', sluit: '17:00', reden: 'feestdagen' },
    { van: '2026-12-24', tot: '2026-12-24', open: true, opent: '10:30', sluit: '17:00', reden: 'kerstavond' },
    { van: '2026-12-25', tot: '2026-12-26', open: false, reden: 'kerst' },
    { van: '2026-12-27', tot: '2026-12-28', open: true, opent: '12:00', sluit: '17:00', reden: 'feestdagen' },
    { van: '2026-12-31', tot: '2027-01-01', open: false, reden: 'oud en nieuw' },
    { van: '2027-01-03', tot: '2027-01-05', open: false, reden: 'even bijkomen' },
  ],
  toelichting: null,
}

export const startpagina: Startpagina = {
  heroFoto: foto('bar-met-saxofoon'),
  heroTekst:
    'Koffie aan de lange bar, een lunch met een knipoog, saté die wereldberoemd is in heel Amersfoort en daar een goed glas bij. Al sinds 1991 eet en drinkt u bij Lazy Louis, in twee monumentale panden in het hart van de stad.',
  deurenTitel: 'Waar heeft u trek in?',
  deurenTekst: 'U kunt hier de hele dag terecht. Voor iets te eten, iets te drinken, of allebei.',
  deuren: [
    { titel: 'Lunch', tekst: 'Broodjes, burgers en uitsmijters. En het 12-uurtje, voor wie niet kan kiezen.', foto: foto('broodje-kip-ei'), link: '/lunch', linkTekst: 'Bekijk de lunchkaart' },
    { titel: 'Diner', tekst: 'Saté, spareribs, hertenstoofpot en vegan rendang waar vleeseters stil van worden.', foto: foto('proeverij-parmaham'), link: '/diner', linkTekst: 'Bekijk de dinerkaart' },
    { titel: 'Koffie en borrel', tekst: 'Speciaalbier van de tap, een goed glas wijn of gewoon een kop koffie. Daarvoor hoeft u niet te reserveren.', foto: foto('barman-lacht'), link: '/dranken', linkTekst: 'Bekijk de drankenkaart' },
  ],
  verhaalTitel: 'Twee panden, één lange bar',
  verhaalTekst:
    'Achter de gevels aan de Arnhemsestraat vindt u een café én een restaurant. Aan de ene kant de lange bar met messing tapkranen, aan de andere kant de gedekte tafels. Daartussen hangt, staat en schittert van alles: gouden spiegels, oude instrumenten en een houten saxofonist op ware grootte.\n\nDe naam kregen we van Louis Armstrong. Het “lazy” is van onszelf: hier heeft niemand haast.',
  verhaalFoto: foto('gouden-spiegel'),
  reserverenTitel: 'Een tafel voor u',
  reserverenRegels: [
    'Reserveer online voor lunch of diner. U krijgt direct een bevestiging per mail.',
    'Alleen iets drinken? Loop gewoon gezellig binnen.',
    'Tafels op het terras kunt u niet reserveren. Schuif aan als er plek is.',
  ],
  avondenTitel: 'Avonden om voor te blijven',
  avondenTekst: 'Van meezingen tot pubquiz: er is geregeld iets te doen.',
  fotos: [foto('houten-saxofonist'), foto('speciaalbier-op-de-bar'), foto('kok-maakt-bord-op'), foto('gedekte-tafel-wijn'), foto('dessert-sinaasappel'), foto('grammofoon-hondje')],
  seo: {
    titel: 'Lazy Louis Amersfoort | Grand Café & Restaurant',
    omschrijving: 'Grand café en restaurant in hartje Amersfoort, sinds 1991. Voor koffie, lunch, borrel en diner, met saté, spareribs en seizoensbieren.',
  },
}

export const verhaal: Verhaal = {
  titel: 'Van jazzcafé naar grand café',
  intro:
    'Lazy Louis zit sinds 1991 in twee monumentale panden in het centrum van Amersfoort. We zijn vernoemd naar Louis Armstrong. Het “lazy” staat voor de sfeer: ontspannen, zonder poespas.\n\nIn de loop der jaren vulden de muren zich met instrumenten, schilderijen en verhalen. Het café kreeg een lange bar en een flinke kaart met speciaalbier, het restaurant een kaart met klassiekers en gerechten van het seizoen.\n\nJarenlang kende u ons als Lazy Louis Jazzcafé & Eethuys. Maar u komt hier net zo goed voor de lunch, een borrel of een avond uit eten. Een grand café dus. Zo noemen we onszelf nu ook.',
  foto: foto('de-bar'),
  kroniek: [
    { jaar: '1895', titel: 'Twee panden', tekst: 'Aan de Arnhemsestraat verrijzen de twee panden waar Lazy Louis nu in zit, midden in de oude binnenstad.' },
    { jaar: '1991', titel: 'De deuren gaan open', tekst: 'Lazy Louis begint als jazzcafé en eethuys, vernoemd naar Louis Armstrong.' },
    { jaar: 'Jaren ’90', titel: 'De muren vullen zich', tekst: 'Na een expositie van een portretschilder koopt het café de meeste schilderijen. Instrumenten komen binnen via ruilen en kleine aankopen.' },
    { jaar: '2026', titel: 'Lazy Louis Lounge', tekst: 'Een vaste avond in de maand voor 55-plussers, met meezingen, pubquiz en spelletjes.' },
    { jaar: 'Nu', titel: 'Grand café', tekst: 'De bar is nog even lang en de saté nog even groot. Alleen zeggen we nu gewoon wat we al jaren zijn.' },
  ],
  broodTitel: 'Betaald met een tekening',
  broodTekst:
    'Herman Brood trad op in Amersfoort, streek neer aan onze bar en vereffende zijn drankrekening met een tekening. Hij noemde haar “Lazy Louis stillevend”. Ze hangt er nog steeds.',
  weetjes: [
    { titel: 'De houten saxofonist', tekst: 'Halverwege het café staat een saxofonist van hout, op ware grootte. Hij kwam van een kunsthandelaar uit de buurt, die vond dat hij hier thuishoorde. Wij ook.', foto: foto('houten-saxofonist-profiel') },
    { titel: 'De dame met de klarinet', tekst: 'Naar het toilet? Volg de gouden lijstjes. De dame met de klarinet wijst de vrouwen de weg, de heer met de contrabas de mannen.', foto: null },
    { titel: 'De muziek', tekst: 'Rustig bij de lunch en het diner, met meer vaart bij de borrel. Jazz, blues en soul zijn nooit ver weg. Top 40 zult u hier niet horen.', foto: foto('grammofoon-hondje') },
  ],
  seo: {
    titel: 'Het verhaal van Lazy Louis | In Amersfoort sinds 1991',
    omschrijving: 'Van jazzcafé naar grand café: sinds 1991 in twee panden uit 1895, vernoemd naar Louis Armstrong, met een tekening van Herman Brood aan de muur.',
  },
}

export const agenda: AgendaItem[] = [
  {
    titel: 'Lazy Louis Lounge',
    slug: 'lazy-louis-lounge',
    soort: 'maandelijks',
    weekdag: 'woensdag',
    hoeveelste: '2',
    nietInMaanden: ['8', '9'],
    begint: '20:00',
    eindigt: '24:00',
    samenvatting: 'Dé plek voor 55-plussers om bekenden te treffen en nieuwe mensen te leren kennen. Elke keer met een ander thema: meezingen, pubquiz, een korte lezing of spelletjes.',
    tekst: null,
    gratis: true,
    foto: null,
  },
]

export const nieuws: Nieuwsbericht[] = [
  {
    titel: 'Openingstijden tijdens de feestdagen',
    slug: 'openingstijden-feestdagen',
    datum: '2026-12-05',
    samenvatting: 'Wanneer u rond kerst en oud en nieuw bij ons terechtkunt. Vanaf woensdag 6 januari zijn we er weer zoals u gewend bent.',
    inhoud: rijk(
      'Rond de feestdagen zijn we op andere tijden open dan u gewend bent.',
      '- Zondag 20 en maandag 21 december: 12.00 tot 17.00 uur',
      '- Dinsdag 22 en woensdag 23 december: 10.30 tot 22.00 uur',
      '- Donderdag 24 december: 10.30 tot 17.00 uur',
      '- Vrijdag 25 en zaterdag 26 december: gesloten',
      '- Zondag 27 en maandag 28 december: 12.00 tot 17.00 uur',
      '- Dinsdag 29 en woensdag 30 december: 10.30 tot 22.00 uur',
      '- Donderdag 31 december en vrijdag 1 januari: gesloten',
      '- Zaterdag 2 januari: 10.30 tot 23.00 uur',
      '- Zondag 3 tot en met dinsdag 5 januari: gesloten',
      'Vanaf woensdag 6 januari zijn we er weer. Fijne feestdagen.',
    ),
    foto: null,
  },
]

export const nieuwsConcept: Nieuwsbericht = {
  titel: 'Van jazzcafé naar grand café',
  slug: 'van-jazzcafe-naar-grand-cafe',
  datum: '2027-01-06',
  samenvatting: 'Zelfde plek, zelfde lange bar, zelfde saté. Alleen vertellen we voortaan beter wat u hier kunt doen: eten én drinken.',
  inhoud: rijk(
    'Sinds 1991 kende u ons als Lazy Louis Jazzcafé & Eethuys. Een mooie naam, met één nadeel: wie ons niet kende, vroeg zich af of je hier ook kon eten.',
    'Dat kan. Al ruim vijfendertig jaar zelfs. Daarom heten we voortaan Lazy Louis, Grand Café & Eethuys.',
    '## Wat blijft',
    '- De lange bar, de gouden spiegels en de houten saxofonist',
    '- De saté, nog steeds wereldberoemd in heel Amersfoort',
    '- De naam Lazy Louis, want haast hebben we nog altijd niet',
    '## Wat nieuw is',
    '- Deze website, waarop u de hele kaart met prijzen vindt en direct een tafel reserveert',
    '- Een nieuwsbrief, voor wie een bijzondere avond of een nieuw bier niet wil missen',
    'Graag tot snel, aan de bar of aan tafel.',
  ),
  foto: null,
}

export const vacatures: Vacature[] = [
  {
    titel: 'Medewerker bediening',
    uren: '18 tot 38 uur per week',
    tekst: 'Je hebt oog voor detail, gevoel voor gastvrijheid en kunt goed met collega’s overweg. Je zorgt dat gasten overdag en ’s avonds een fijne tijd hebben, in het café en in het restaurant. Je woont in Amersfoort of in de buurt.',
    aanbod: ['Salaris volgens de horeca-cao', 'Een gezellig team', 'Een rooster dat op tijd bekend is', 'Afwisselende diensten, doordeweeks en in het weekend'],
  },
  {
    titel: 'Medewerker spoelkeuken',
    uren: '2 tot 3 dagen per week',
    tekst: 'Jij bent de onmisbare kracht in de keuken. Je zorgt dat de vaat blinkt, houdt de keuken schoon en helpt de koks. Je woont in Amersfoort of in de buurt.',
    aanbod: ['Een prettige werkplek', 'Een gezellig team met leuke collega’s', 'Goede arbeidsvoorwaarden en een prima salaris'],
  },
]

export const vacaturesPagina: VacaturesPagina = {
  intro: 'Een vol terras, een goedgevulde bar en een keuken die doordraait: dat lukt alleen met een goede ploeg. Iets voor jou?',
  contactNaam: 'Kimberley Hoffstaetter',
  contactEmail: 'kimberley@lazylouis.nl',
}

import type { Vraag } from '../lib/types'

/**
 * Questions guests really ask (from Google's suggestions and the sites of comparable places).
 * A question without an answer is not shown on the site: it waits in the CMS until Kim fills it in.
 */
const v = (op: Vraag['op'], vraag: string, antwoord: string | null = null): Vraag => ({ vraag, antwoord, op })

export const vragen: Vraag[] = [
  v(['start'], 'Kan ik hier ook eten, of is het alleen een café?', 'Allebei. In het restaurant kunt u lunchen en dineren. In het café loopt u binnen voor koffie, een borrel of een biertje aan de lange bar.'),
  v(['start', 'reserveren'], 'Moet ik reserveren?', 'Voor lunch en diner raden wij dat aan. Voor een drankje in het café loopt u gewoon binnen. Tafels op het terras kunt u niet reserveren.'),
  v(['start'], 'Wat zijn de klassiekers van de kaart?', 'Saté Lazy Louis, Mr. Armstrong’s Spareribs van 500 gram, de nacho’s van Lazy’s Cantina en bij de lunch de Uitsmijter Lazy Louis met rundvleesragout en bacon.'),
  v(['start', 'contact'], 'Waar vind ik Lazy Louis?', 'Aan de Arnhemsestraat 1-3 in de binnenstad van Amersfoort, vlak bij de Varkensmarkt en de Onze Lieve Vrouwetoren.'),

  v(['lunch'], 'Kan ik glutenvrij lunchen?', 'Onze lunchgerechten zijn ook met glutenvrij brood te bestellen. Meld een allergie altijd even, dan vertellen wij u wat er in het gerecht zit.'),
  v(['lunch'], 'Wat zit er in het 12-uurtje?', 'Een kopje soep naar keuze, een kleine uitsmijter met ham en een rundvleeskroket, met bruin of wit brood.'),
  v(['lunch'], 'Wat is er vegetarisch?', 'Alles met een sterretje is vegetarisch of kunnen wij zo maken. Denk aan de Holle Bolle Gijt met warme geitenkaas, de Vega Burger en verschillende uitsmijters en omeletten. Vegakroketten zijn er ook.'),
  v(['lunch', 'diner', 'contact'], 'Hoe laat opent en sluit de keuken?'),
  v(['lunch', 'diner'], 'Is er een kindermenu, en zijn er kinderstoelen?'),

  v(['diner'], 'Hoe groot zijn de porties?', 'Mr. Armstrong’s Spareribs zijn 500 gram, met salade, knoflooksaus en friet. De McLazy Burger is 200 gram rundvlees, of 400 gram als u een dubbele neemt. De eendenbout van de Fat Canard weegt 400 gram.'),
  v(['diner'], 'Wat eet ik als ik vegetarisch of vegan eet?', 'De Vega Burger van avocado en mais, de salade met warme geitenkaas of Is it Rendang?, onze vegan rendang van jackfruit. Van andere gerechten met een sterretje maken wij graag een vegetarische versie.'),
  v(['diner'], 'Kan ik op zondagavond bij u eten?', 'Nee, op de open zondagen zijn wij er van 12.00 tot 17.00 uur, voor lunch en borrel.'),
  v(['diner'], 'Welke dinergerechten kunnen glutenvrij?'),

  v(['dranken'], 'Moet ik reserveren voor een borrel?', 'Nee. Voor een drankje in het café loopt u gewoon binnen.'),
  v(['dranken'], 'Wat komt er van de tap?', 'Onder meer Amstel, Affligem Blond, Brand Weizen en Skuumkoppe en Tripel van Texel. Daarnaast is er een kaart met wisselende seizoensbieren.'),
  v(['dranken'], 'Heeft u ook alcoholvrij bier?', 'Zeker. Onder meer Affligem Blond, Brand IPA en Skuumkoppe, allemaal 0.0.'),
  v(['dranken'], 'Kan ik er iets bij eten?', 'Nacho’s uit de oven, brood met kruidenboter en aioli, of ¡Qué Pasa!: onze tapasplank voor twee.'),
  v(['dranken'], 'Welke seizoensbieren staan er nu op de kaart?'),
  v(['dranken'], 'Is er een borrelkaart, en gebak bij de koffie?'),

  v(['verhaal'], 'Is dit hetzelfde Lazy Louis als het jazzcafé?', 'Ja. Sinds 1991 kende u ons als Lazy Louis Jazzcafé & Eethuys. Dezelfde plek, dezelfde klassiekers, en een naam die beter vertelt wat u hier kunt doen: eten én drinken.'),
  v(['verhaal'], 'Is er nog livemuziek?', 'Niet op vaste avonden. De jazz en blues komen uit de boxen en hangen aan de muur. Staat er iets bijzonders gepland, dan leest u dat in de agenda.'),

  v(['reserveren'], 'Is mijn reservering meteen definitief?', 'Ja, zodra u de bevestigingsmail heeft ontvangen.'),
  v(['reserveren'], 'Kan ik op zondag reserveren?', 'Ja, voor de lunch op de eerste en de laatste zondag van de maand, tussen 12.00 en 17.00 uur.'),
  v(['reserveren'], 'Met hoeveel personen kan ik komen, en is er een aparte ruimte?'),
  v(['reserveren'], 'Hoe lang houdt u mijn tafel vast als ik later ben?'),

  v(['contact'], 'Waar kan ik parkeren?', 'De binnenstad is autoluw. Parkeer in een van de garages in of net buiten het centrum. Welke dat zijn en wat ze kosten, vindt u op https://www.tijdvooramersfoort.nl/nl/winkelen/praktische-info'),
  v(['contact'], 'Hoe kom ik er met het openbaar vervoer?', 'Tientallen bussen stoppen bij de haltes Centrum en Stadhuis. Vanaf station Amersfoort Centraal kunt u ook naar de binnenstad lopen of een OV-fiets huren.'),
  v(['contact'], 'Is mijn hond welkom, binnen en op het terras?'),
  v(['contact'], 'Kan ik met een rolstoel naar binnen, en is er een aangepast toilet?'),
  v(['contact'], 'Hoe kan ik betalen? Kan het ook contant?'),
]

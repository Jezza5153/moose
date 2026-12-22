/** The menus as published on lazylouis.nl on 22 December 2026 (spelling tidied, prices untouched). */
import type { Kaart } from '../lib/types'

const VEGA = 'Gerechten met een sterretje zijn vegetarisch, of bereiden wij op verzoek vegetarisch.'
const ALLERGIE = 'Heeft u een allergie? Meld het ons. Wij vertellen u graag over de allergenen in onze gerechten.'

type Zaad = Omit<Kaart, 'foto'> & { foto: string }

export const lunch: Zaad = {
  soort: 'lunch',
  titel: 'Lunch',
  ondertitel: 'Overdag, van dinsdag t/m zaterdag en op de open zondagen',
  intro: 'Broodjes, burgers, uitsmijters, soep en salades. En natuurlijk het 12-uurtje, voor wie niet kan kiezen.',
  foto: 'broodje-kip-ei',
  seo: {
    titel: 'Lunchen in het centrum van Amersfoort | Lazy Louis',
    omschrijving: 'Lunch in hartje Amersfoort: uitsmijters, broodjes, burgers, salades en Lazy’s 12-uurtje. Dinsdag t/m zaterdag en op de open zondagen.',
  },
  notities: ['Onze lunchgerechten zijn ook met glutenvrij brood te bestellen.', VEGA, ALLERGIE],
  secties: [
    { titel: 'Meatlovers', gerechten: [
      { naam: 'Amsterdammertje', prijs: 13.5, omschrijving: 'Broodje gehaktbal met satésaus (andere saus kan ook)' },
      { naam: 'Texas Ribs', prijs: 15, omschrijving: 'Gegrild broodje met boneless ribs, gebakken uien en knoflooksaus' },
      { naam: 'Mr. Armstrong’s Spareribs', prijs: 29, favoriet: true, omschrijving: 'Echte malse spareribs (500 gram) met salade, knoflooksaus en keuze uit frietjes of brood' },
      { naam: 'Saté Lazy Louis', prijs: 23, favoriet: true, label: 'Wereldberoemd in heel Amersfoort', omschrijving: 'Reuzenspies van kipfilet of varkenshaas met satésaus, atjar, kroepoek, gebakken uitjes en keuze uit friet of rijst' },
    ] },
    { titel: 'Burgers', gerechten: [
      { naam: 'Louisiana Shrimp Burger', prijs: 13.5, omschrijving: 'Krokante garnalenburger op een briochebol met chilimayonaise, sla, komkommer, rode ui, salade en chips' },
      { naam: 'Big McLazy’s Hamburger', prijs: 16, omschrijving: '100% runderburger van de grill op een briochebol met cheddar, spek, burgersaus, tomaat, augurk, ui en salade' },
      { naam: 'Honey Chicken Burger', prijs: 13.5, omschrijving: 'Krokante kipburger op een briochebol met bbq-saus, tomaat, rode ui, sla en tortillachips', extras: [{ label: 'Met kaas', prijs: 14.5 }] },
      { naam: 'Vega Burger', prijs: 13.5, vega: true, omschrijving: 'Krokante burger van avocado en mais op een briochebol met cheddar, tomaat, sla, ui, augurk en tortillachips' },
    ] },
    { titel: 'Chef’s Specials', gerechten: [
      { naam: 'Holle Bolle Gijt', prijs: 14.5, vega: true, omschrijving: 'Meergranenbroodje met warme geitenkaas, honing en walnoten (kan ook met brie)' },
      { naam: 'Smokey Salmon', prijs: 15, omschrijving: 'Meergranenbroodje met gerookte zalm, wasabimayonaise, komkommer en rode ui (kan ook met groene pesto)' },
      { naam: 'Ciao Bella', prijs: 15, omschrijving: 'Italiaanse bol met carpaccio van ossenhaas, Parmezaanse kaas, pijnboompitjes, truffelmayonaise en groene gezelligheid (kan ook met groene pesto)' },
      { naam: 'Wall Street Crash', prijs: 13.5, omschrijving: 'Clubsandwich op een Italiaanse bol met gerookte kip, bacon, tomaat, sla, bbq-saus, mayonaise en chips (nog altijd verkrijgbaar met guacamole)' },
      { naam: 'Van Dam’s Delicatesse', prijs: 12.5, omschrijving: 'Twee ambachtelijke rundvleeskroketten met mosterd en bruin of wit brood', extras: [{ label: 'Met vegakroketten', prijs: 14 }] },
    ] },
    { titel: 'Tapas Tip', gerechten: [
      { naam: 'Lazy’s Cantina', prijs: 14.5, vega: true, favoriet: true, omschrijving: 'Mexicaanse nacho’s uit de oven met cheddar, jalapeñopepers en rundergehakt, met guacamole en sour cream' },
      { naam: 'Nachoribs', prijs: 16.5, omschrijving: 'Nacho’s uit de oven met boneless ribs, uien, mais, cheddar en knoflooksaus' },
      { naam: '¡Qué Pasa!', prijs: 29, voorTwee: true, omschrijving: 'Lazy’s tapasplank: nacho’s met rundergehakt en cheddar, garnalenkroketjes, parmaham, rendang van jackfruit en patatas bravas' },
    ] },
    { titel: 'Lazy’s Eggsclusive', intro: 'Met wit of bruin brood', gerechten: [
      { naam: 'Uitsmijter kaas, ham of spek', prijs: 10.5, vega: true },
      { naam: 'Uitsmijter ham en kaas', prijs: 11.5 },
      { naam: 'Uitsmijter ham, kaas en spek', prijs: 12.5 },
      { naam: 'Uitsmijter kipfilet', prijs: 11.5 },
      { naam: 'Uitsmijter Lazy Louis', prijs: 12.5, favoriet: true, omschrijving: 'Al vele jaren een begrip, met rundvleesragout en bacon' },
      { naam: 'Omelet kaas, champignons of ham', prijs: 11, vega: true },
      { naam: 'Omelet ham en kaas', prijs: 11.5 },
      { naam: 'Omelet kaas en champignons', prijs: 11.5, vega: true },
      { naam: 'Omelet ham, kaas en champignons', prijs: 12.5 },
      { naam: 'Lazy’s 12-uurtje', prijs: 16.5, favoriet: true, omschrijving: 'Een kopje soep naar keuze, een kleine uitsmijter met ham en een rundvleeskroket, met bruin of wit brood' },
    ] },
    { titel: 'Soep', gerechten: [
      { naam: 'Simply Red', prijs: 7.5, vega: true, omschrijving: 'Een rijkgevulde tomatensoep met kip' },
      { naam: 'Lazy’s Choice', prijs: 7.5, omschrijving: 'Vraag gerust welke soep we vandaag serveren' },
    ] },
    { titel: 'Tosti’s', intro: 'Met wit of bruin brood', gerechten: [
      { naam: 'Kaas', prijs: 5.5, vega: true },
      { naam: 'Brie, walnoten en honing', prijs: 7.5 },
      { naam: 'Ham en kaas', prijs: 6 },
      { naam: 'Kaas en tomaat', prijs: 6, vega: true },
      { naam: 'Hawaï', prijs: 7 },
    ] },
    { titel: 'Salades', gerechten: [
      { naam: 'Comme ci, Comme Chèvre', prijs: 16.5, vega: true, omschrijving: 'Gemengde salade met warme geitenkaas, honing en walnoten' },
      { naam: 'Salmon Burke', prijs: 16.5, omschrijving: 'Gemengde salade met gerookte zalm, rodebietenmayonaise, komkommer en rode ui' },
      { naam: 'Salade Ciao Bella', prijs: 17, omschrijving: 'Carpaccio, Parmezaanse kaas, pijnboompitjes en truffelmayonaise (kan ook met groene pesto)' },
    ] },
  ],
}

export const diner: Zaad = {
  soort: 'diner',
  titel: 'Diner',
  ondertitel: '’s Avonds, van dinsdag t/m zaterdag',
  intro: 'Een mooie mix van klassieke en moderne gerechten, in het teken van het seizoen.',
  foto: 'proeverij-parmaham',
  seo: {
    titel: 'Dineren in Amersfoort centrum: saté en ribs | Lazy Louis',
    omschrijving: 'Uit eten in hartje Amersfoort: Saté Lazy Louis, spareribs, burgers, hertenstoofpot en vegan rendang. Dinsdag t/m zaterdag. Reserveer online.',
  },
  notities: [VEGA, ALLERGIE],
  secties: [
    { titel: 'Voorpret', gerechten: [
      { naam: 'Simply Red', prijs: 7.5, vega: true, omschrijving: 'Een rijkgevulde tomatensoep met kip' },
      { naam: 'Lazy’s Choice', prijs: 7.5, vega: true, omschrijving: 'Vraag gerust welke soep we vandaag serveren' },
      { naam: 'Scampi', prijs: 16.5, omschrijving: 'In rode pesto gebakken garnalen op een bedje van smeuïge risotto' },
      { naam: 'Lazy’s Cantina', prijs: 14.5, vega: true, omschrijving: 'Mexicaanse nacho’s uit de oven met cheddar, jalapeñopepers, rundergehakt, guacamole en zure room', extras: [{ label: 'Als Macho Nacho’s', prijs: 21.5 }] },
      { naam: '¡Qué Pasa!', prijs: 30.5, voorTwee: true, omschrijving: 'Lazy’s tapasplank: nacho’s met rundergehakt en cheddar, garnalenkroketjes, parmaham, rendang van jackfruit en patatas bravas' },
      { naam: 'Carpaccio', prijs: 15.5, omschrijving: 'Carpaccio van ossenhaas met Parmezaanse kaas, pijnboompitjes, truffelmayonaise en groene gezelligheid (kan ook met groene pesto)', extras: [{ label: 'Als maaltijdsalade', prijs: 21 }] },
      { naam: 'Comme ci, Comme Chèvre', prijs: 15.5, vega: true, omschrijving: 'Gemengde salade met warme geitenkaas, honing en walnoten', extras: [{ label: 'Als maaltijdsalade', prijs: 22 }] },
      { naam: 'Salmon Burke', prijs: 15.5, omschrijving: 'Gemengde salade met gerookte zalm, wasabimayonaise, komkommer en rode ui', extras: [{ label: 'Als maaltijdsalade', prijs: 21 }] },
      { naam: 'Stokbrood', prijs: 7.5, omschrijving: 'Met kruidenboter en aioli' },
      { naam: 'Breekbrood', prijs: 8.5, omschrijving: 'Met kruidenboter en aioli' },
    ] },
    { titel: 'Hoofdmoot', gerechten: [
      { naam: 'Carnivore Plateau', prijs: 62.5, voorTwee: true, omschrijving: 'Voor onze vleesliefhebbers. Plateau met onze hardlopers: saté van kip of haas, spareribs en burger, met salade en frietjes' },
      { naam: 'Louisiana Shrimp Burger', prijs: 25, omschrijving: 'Krokante garnalenburger op een briochebol met chilimayonaise, sla, komkommer, rode ui, salade en frietjes' },
      { naam: 'Risotto Scampi', prijs: 29, omschrijving: 'Gebakken scampi in een romige rodepestosaus op een bedje van risotto met Parmezaanse kaas en pijnboompitjes' },
      { naam: 'Fat Canard', prijs: 30.5, omschrijving: 'Gekonfijte eendenbout van 400 gram met vijgensaus, aardappelmousseline en bundelzwammen' },
      { naam: 'Oh Deer', prijs: 29.5, favoriet: true, omschrijving: 'Hertenstoofpot met rodekool, krieltjes, spruitjes, spekjes en bundelzwammen' },
      { naam: 'Mr. Armstrong’s Spareribs', prijs: 29.75, favoriet: true, omschrijving: 'Echte malse spareribs (500 gram) met salade, knoflooksaus en friet' },
      { naam: 'McLazy Burger', prijs: 25, omschrijving: 'Authentieke 100% runderburger van 200 gram op een briochebol met cheddar, baconjam, salade, ui, burgersaus en friet', extras: [{ label: 'Dubbele burger (400 gram)', prijs: 30 }] },
      { naam: 'Vega Burger', prijs: 23, vega: true, omschrijving: 'Krokante burger van avocado en mais op een briochebol met cheddar, burgersaus en friet' },
      { naam: 'Saté Lazy Louis', prijs: 24.5, favoriet: true, label: 'Wereldberoemd in heel Amersfoort', omschrijving: 'Reuzenspies van kipfilet of varkenshaas met satésaus, atjar, kroepoek, gebakken uitjes en keuze uit friet of rijst' },
      { naam: 'Is it Rendang?', prijs: 25, vega: true, favoriet: true, omschrijving: 'Vegan rendang van jackfruit met zoetzure komkommer en ui, cassavekroepoek en rijst' },
    ] },
    { titel: 'Zoete Finale', gerechten: [
      { naam: 'Skillet Cookie', prijs: 10, favoriet: true, omschrijving: 'Versgebakken salted-caramelkoekje met chocochips en een bol vanille-ijs. Duurt 10 minuutjes, maar is dat zeer zeker waard' },
      { naam: 'White Chocolate Blondie', prijs: 11, omschrijving: 'Gebakken blondie met opgeklopte karamel, gel van citrus en een bol ijs' },
      { naam: 'Chocoholics', prijs: 9.5, omschrijving: 'De ultieme chocoladebrownie met een bol ijs en slagroom, voor de echte chocolover' },
      { naam: 'Cheesecake', prijs: 11, omschrijving: 'Heerlijke cheesecake met een bol ijs en slagroom' },
      { naam: 'Dame Blanche', prijs: 9.5, omschrijving: 'Drie bollen vanille-ijs met chocoladesaus en slagroom' },
      { naam: 'Mr. Moskowicz', prijs: 9.5, omschrijving: 'Drie bollen vanille-ijs met echte oud-Hollandse advocaat en slagroom (chocolade-ijs kan ook)' },
    ] },
    { titel: 'Lazy’s Dessert Tip', intro: 'Voor erbij, of in plaats van', gerechten: [
      { naam: 'Nectar Pedro Ximénez sherry', prijs: 7.4 },
      { naam: 'Presidential Porto White', prijs: 4.9 },
      { naam: 'Presidential Porto Ruby', prijs: 4.5 },
      { naam: 'Presidential Porto Tawny', prijs: 4.9 },
      { naam: 'Espresso Martini', prijs: 9, omschrijving: 'Koffiecocktail van espresso, Kahlúa en wodka' },
      { naam: 'Limoncello', prijs: 5.5 },
    ] },
  ],
}

export const dranken: Zaad = {
  soort: 'dranken',
  titel: 'Dranken',
  ondertitel: 'De hele dag, aan de bar of aan tafel',
  intro: 'Van de eerste koffie tot het laatste biertje. Naast de tap staat een speciaalbierkaart die met de seizoenen meegaat.',
  foto: 'speciaalbier-op-de-bar',
  seo: {
    titel: 'Borrel, speciaalbier en wijn in Amersfoort | Lazy Louis',
    omschrijving: 'Borrelen aan de lange bar in hartje Amersfoort: bier van de tap, wisselende seizoensbieren, wijn, koffie en alcoholvrij. Loop gewoon binnen.',
  },
  notities: [
    'Wij hebben een speciaalbierkaart met wisselende bieren van het seizoen. Vraag ernaar aan de bar.',
    'Wij hebben ook een uitgebreide wijnkaart.',
    'Al onze koffies zijn ook cafeïnevrij te bestellen.',
  ],
  secties: [
    { titel: 'Bier van de tap', gerechten: [
      { naam: 'Amstel fluitje', prijs: 3.5 }, { naam: 'Amstel vaasje', prijs: 3.8 }, { naam: 'Amstel pul', prijs: 7.2 },
      { naam: 'Texelse Jutters Bock', prijs: 7.9 }, { naam: 'Texelse Skuumkoppe', prijs: 6.4 }, { naam: 'Texelse Tripel', prijs: 6.7 },
      { naam: 'Affligem Blond', prijs: 6.2 }, { naam: 'Brand Weizen', prijs: 6.7 },
    ] },
    { titel: 'Alcoholvrij bier', gerechten: [
      { naam: 'Heineken 0.0', prijs: 3.9 }, { naam: 'Amstel Radler 0.0', prijs: 3.7 }, { naam: 'Affligem Blond 0.0', prijs: 5 },
      { naam: 'Brand IPA 0.0', prijs: 4.8 }, { naam: 'Texelse Skuumkoppe 0.0', prijs: 6.3 }, { naam: 'Erdinger 0.4', prijs: 4.7 },
    ] },
    { titel: 'Open wijnen', intro: 'Per glas', gerechten: [
      { naam: 'Sauvignon Blanc', prijs: 5.5, omschrijving: 'Wit' }, { naam: 'Leafs Chardonnay', prijs: 5.4, omschrijving: 'Wit' },
      { naam: 'Crema Regala Pinot Grigio', prijs: 5.3, omschrijving: 'Wit' }, { naam: 'Zoete witte wijn', prijs: 5.3, omschrijving: 'Wit' },
      { naam: 'Gamay Rosé', prijs: 5.5, omschrijving: 'Rosé' }, { naam: 'Riddle Creek Shiraz', prijs: 5.5, omschrijving: 'Rood' },
      { naam: '3 Passo Rosso', prijs: 7.5, omschrijving: 'Rood, biologisch' },
    ] },
    { titel: 'Koffie en thee', gerechten: [
      { naam: 'Koffie', prijs: 3.3 }, { naam: 'Espresso', prijs: 3.3 }, { naam: 'Dubbele espresso', prijs: 4.6 }, { naam: 'Cappuccino', prijs: 3.7 },
      { naam: 'Latte macchiato', prijs: 4 }, { naam: 'Koffie verkeerd', prijs: 4 }, { naam: 'Flat white', prijs: 4.8 }, { naam: 'Karamelsiroop erbij', prijs: 0.75 },
      { naam: 'Thee', prijs: 3.3 }, { naam: 'Verse munt', prijs: 4.2 }, { naam: 'Verse gember', prijs: 4.2 }, { naam: 'Verse munt en gember', prijs: 4.6 },
      { naam: 'Verse gember en sinaasappel', prijs: 4.6 }, { naam: 'Verse kruidenmix', prijs: 4.9 },
      { naam: 'Warme chocolademelk', prijs: 4.3, extras: [{ label: 'Met slagroom', prijs: 4.8 }] },
    ] },
    { titel: 'Speciale koffies', intro: 'Allemaal voor dezelfde prijs', gerechten: [
      { naam: 'Irish Coffee', prijs: 8.5 }, { naam: 'Spanish Coffee', prijs: 8.5 }, { naam: 'French Coffee', prijs: 8.5 }, { naam: 'Italian Coffee', prijs: 8.5 },
      { naam: 'American Coffee', prijs: 8.5 }, { naam: 'Coffee Brazil', prijs: 8.5 }, { naam: 'Coffee 43', prijs: 8.5 },
    ] },
    { titel: 'Fris', gerechten: [
      { naam: 'Sourcy blauw of rood', prijs: 3, extras: [{ label: 'Fles van 75 cl', prijs: 7 }] }, { naam: 'Pepsi Cola of Max', prijs: 3.4 }, { naam: 'Seven Up', prijs: 3.4 },
      { naam: 'Sisi Orange', prijs: 3.4 }, { naam: 'Royal Club cassis, tonic, bitter lemon of ginger beer', prijs: 3.4 }, { naam: 'Royal Club appelsap', prijs: 3.6 },
      { naam: 'Rivella', prijs: 3.4 }, { naam: 'Lipton Ice Tea of Green', prijs: 3.6 }, { naam: 'Verse jus d’orange', prijs: 4, extras: [{ label: 'Groot glas', prijs: 7 }] },
      { naam: 'Chocomel', prijs: 3.6 }, { naam: 'Fristi', prijs: 3.6 },
    ] },
  ],
}

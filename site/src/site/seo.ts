import type { Metadata } from 'next'
import { site } from '../cms/voorbeeld'
import { komendeAgenda } from '../lib/agenda'
import { nuInAmsterdam, offset, plusDagen, schrijfDatum } from '../lib/datum'
import type { AgendaItem, Instellingen, Kaart, Nieuwsbericht, Openingstijden, Seo } from '../lib/types'
import { komendeUitzonderingen, dagStand, openZondagen } from '../lib/uren'
import { telLink } from './klein'

export const isLive = () => process.env.SITE_LIVE === '1'
const vol = (pad: string) => `${site()}${pad === '/' ? '' : pad}`

export function meta(seo: Seo, pad: string, foto?: string): Metadata {
  return {
    title: { absolute: seo.titel }, description: seo.omschrijving, alternates: { canonical: vol(pad) || site() },
    openGraph: { type: 'website', locale: 'nl_NL', siteName: 'Lazy Louis', title: seo.titel, description: seo.omschrijving, url: vol(pad) || site(), images: [{ url: foto ?? '/deel.jpg', width: 1200, height: 630 }] },
    twitter: { card: 'summary_large_image' },
  }
}

const DAG: Record<string, string> = { maandag: 'Monday', dinsdag: 'Tuesday', woensdag: 'Wednesday', donderdag: 'Thursday', vrijdag: 'Friday', zaterdag: 'Saturday', zondag: 'Sunday' }
const ID = () => `${site()}/#zaak`

export function zaakGegevens(i: Instellingen, o: Openingstijden) {
  const vandaag = nuInAmsterdam().datum
  const spec = (datum: string, slot: { van: string; tot: string } | null) => ({ '@type': 'OpeningHoursSpecification', validFrom: datum, validThrough: datum, opens: slot?.van ?? '00:00', closes: slot?.tot ?? '00:00' })
  // Sundays follow a rule schema.org cannot express, so the coming ones are listed by date.
  const zondagen = o.zondagenBeperkt ? openZondagen(o, vandaag, 6) : []
  const bijzonder = new Map(komendeUitzonderingen(o, vandaag, 60).map((d) => [d.datum, dagStand(o, d.datum).slot]))
  for (const z of zondagen) bijzonder.set(z, dagStand(o, z).slot)
  return {
    '@context': 'https://schema.org', '@type': 'Restaurant', '@id': ID(), name: i.naam, alternateName: [`${i.naam} ${i.ondertitel}`, 'Lazy Louis Jazzcafé & Eethuys'], description: i.omschrijving, url: site(),
    telephone: telLink(i.telefoon).slice(4), email: i.email, foundingDate: String(i.sinds), priceRange: '€€', servesCuisine: ['Nederlands', 'Internationaal'], currenciesAccepted: 'EUR',
    logo: `${site()}/icoon.svg`, image: [`${site()}/foto/bar-met-saxofoon.jpg`, `${site()}/foto/gedekte-tafel-wijn.jpg`, `${site()}/foto/broodje-kip-ei.jpg`],
    address: { '@type': 'PostalAddress', streetAddress: i.straat, postalCode: i.postcode, addressLocality: i.plaats, addressRegion: 'Utrecht', addressCountry: 'NL' },
    geo: { '@type': 'GeoCoordinates', latitude: 52.1535815, longitude: 5.3872044 }, hasMap: i.kaartUrl,
    openingHoursSpecification: o.dagen.filter((d) => d.open && d.van && d.tot && !(d.dag === 'zondag' && o.zondagenBeperkt)).map((d) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: DAG[d.dag], opens: d.van, closes: d.tot })),
    specialOpeningHoursSpecification: [...bijzonder].sort(([a], [b]) => a.localeCompare(b)).map(([datum, slot]) => spec(datum, slot)),
    hasMenu: ['/lunch', '/diner', '/dranken'].map((p) => `${site()}${p}`), acceptsReservations: `${site()}/reserveren`,
    potentialAction: { '@type': 'ReserveAction', target: { '@type': 'EntryPoint', urlTemplate: `${site()}/reserveren`, inLanguage: 'nl' }, result: { '@type': 'FoodEstablishmentReservation', name: 'Tafel reserveren' } },
    sameAs: [i.instagram, i.facebook].filter(Boolean),
  }
}

export const websiteGegevens = (i: Instellingen) => ({ '@context': 'https://schema.org', '@type': 'WebSite', '@id': `${site()}/#website`, name: i.naam, alternateName: `${i.naam} ${i.ondertitel}`, url: site(), inLanguage: 'nl', publisher: { '@id': ID() } })

export const kaartGegevens = (k: Kaart, pad: string) => ({
  '@context': 'https://schema.org', '@type': 'Menu', '@id': `${site()}${pad}#kaart`, name: `${k.titel} bij Lazy Louis`, url: `${site()}${pad}`, inLanguage: 'nl', mainEntityOfPage: `${site()}${pad}`,
  ...(k.gewijzigdOp ? { dateModified: k.gewijzigdOp } : {}),
  hasMenuSection: k.secties.map((s) => ({
    '@type': 'MenuSection', name: s.titel,
    hasMenuItem: s.gerechten.map((g) => ({
      '@type': 'MenuItem', name: g.naam, ...(g.omschrijving ? { description: g.omschrijving } : {}),
      ...(typeof g.prijs === 'number' ? { offers: { '@type': 'Offer', price: g.prijs.toFixed(2), priceCurrency: 'EUR' } } : {}),
    })),
  })),
})

const tijdstip = (datum: string, tijd: string) => (tijd === '24:00' ? `${plusDagen(datum, 1)}T00:00:00${offset(datum)}` : `${datum}T${tijd}:00${offset(datum)}`)
export const agendaGegevens = (items: AgendaItem[], o: Openingstijden, i: Instellingen) =>
  komendeAgenda(items, o).flatMap(({ item, datum, daarna }) => [datum, ...daarna].map((d) => {
    const naMiddernacht = item.eindigt && item.eindigt !== '24:00' && item.eindigt <= item.begint
    return {
      '@context': 'https://schema.org', '@type': 'Event', name: item.titel, description: item.samenvatting, startDate: tijdstip(d, item.begint),
      ...(item.eindigt ? { endDate: tijdstip(naMiddernacht ? plusDagen(d, 1) : d, item.eindigt) } : {}),
      eventStatus: 'https://schema.org/EventScheduled', eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode', location: { '@id': ID(), '@type': 'Restaurant', name: i.naam, address: `${i.straat}, ${i.postcode} ${i.plaats}` },
      organizer: { '@id': ID(), '@type': 'Restaurant', name: i.naam }, ...(item.gratis ? { isAccessibleForFree: true } : {}), image: item.foto?.url ?? `${site()}/deel.jpg`,
    }
  }))

export const berichtGegevens = (n: Nieuwsbericht) => [
  { '@context': 'https://schema.org', '@type': 'NewsArticle', headline: n.titel, description: n.samenvatting, datePublished: n.datum, inLanguage: 'nl', mainEntityOfPage: `${site()}/nieuws/${n.slug}`, author: { '@id': ID(), '@type': 'Restaurant', name: 'Lazy Louis' }, publisher: { '@id': ID() }, ...(n.foto ? { image: n.foto.url } : {}) },
  { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [['Nieuws', '/nieuws'], [n.titel, `/nieuws/${n.slug}`]].map(([name, p], k) => ({ '@type': 'ListItem', position: k + 1, name, item: `${site()}${p}` })) },
]
export { schrijfDatum }

import type { Block, CollectionConfig } from 'payload'
import { WEEK } from '../../lib/datum'
import { inhoud } from '../toegang'
import { fotoVeld, seoTab, slugVeld, tijdVeld } from '../velden'
import { verversHooks } from '../ververs'
import { voorbeeldVan } from '../voorbeeld'

const drafts = { drafts: { autosave: { interval: 1500 } }, maxPerDoc: 25 }

export const Fotos: CollectionConfig = {
  slug: 'fotos',
  labels: { singular: 'Foto', plural: 'Foto’s' },
  admin: { group: 'Website', useAsTitle: 'alt', defaultColumns: ['filename', 'alt', 'updatedAt'], description: 'Sleep hier foto’s heen, ook rechtstreeks van je telefoon. Ze worden vanzelf kleiner gemaakt voor de site.' },
  // Photos are public by nature: the website and the newsletter show them to everybody.
  access: { ...inhoud, read: () => true },
  hooks: verversHooks,
  upload: {
    staticDir: process.env.FOTO_MAP || 'media',
    mimeTypes: ['image/jpeg', 'image/png', 'image/webp', 'image/avif', 'image/svg+xml'],
    resizeOptions: { width: 2400, height: 2400, fit: 'inside', withoutEnlargement: true },
    adminThumbnail: ({ doc }) => (doc.url as string) ?? null,
    focalPoint: true,
    crop: true,
  },
  fields: [
    { name: 'alt', type: 'text', label: 'Wat staat er op de foto?', required: true, admin: { description: 'Voor blinde en slechtziende gasten, en voor Google. Bijvoorbeeld: Barman tapt een biertje achter de lange bar.' } },
  ],
}

export const Nieuws: CollectionConfig = {
  slug: 'nieuws',
  labels: { singular: 'Nieuwsbericht', plural: 'Nieuws' },
  admin: { group: 'Wat er speelt', useAsTitle: 'titel', defaultColumns: ['titel', 'datum', '_status'], ...voorbeeldVan((d) => `/nieuws/${d.slug || ''}`) },
  access: inhoud, versions: drafts, hooks: verversHooks, defaultSort: '-datum',
  fields: [
    { name: 'titel', type: 'text', label: 'Titel', required: true },
    { name: 'samenvatting', type: 'textarea', label: 'Korte samenvatting', required: true, maxLength: 220, admin: { rows: 2, description: 'Een of twee zinnen. Staat in het overzicht en in Google.' } },
    { name: 'inhoud', type: 'richText', label: 'Bericht', required: true },
    fotoVeld('foto', 'Foto (mag leeg)'),
    { name: 'datum', type: 'date', label: 'Datum', required: true, defaultValue: () => new Date().toISOString(), admin: { position: 'sidebar', date: { pickerAppearance: 'dayOnly', displayFormat: 'd MMMM yyyy' } } },
    slugVeld('titel'),
  ],
}

const maandelijks = (_d: unknown, s: { soort?: string }) => s?.soort === 'maandelijks'
export const Agenda: CollectionConfig = {
  slug: 'agenda',
  labels: { singular: 'Avond', plural: 'Avonden en agenda' },
  admin: { group: 'Wat er speelt', useAsTitle: 'titel', defaultColumns: ['titel', 'soort', 'datum', '_status'], description: 'Hollandse avond, pubquiz, wildavond: zet het hier neer. Is de avond voorbij, dan verdwijnt hij vanzelf van de site.', ...voorbeeldVan(() => '/agenda') },
  access: inhoud, versions: drafts, hooks: verversHooks,
  fields: [
    { name: 'titel', type: 'text', label: 'Naam van de avond', required: true },
    { name: 'soort', type: 'radio', label: 'Hoe vaak', required: true, defaultValue: 'eenmalig', admin: { layout: 'horizontal' }, options: [{ label: 'Eén keer', value: 'eenmalig' }, { label: 'Elke maand', value: 'maandelijks' }] },
    { name: 'datum', type: 'date', label: 'Datum', admin: { condition: (_d, s) => s?.soort !== 'maandelijks', date: { pickerAppearance: 'dayOnly', displayFormat: 'EEEE d MMMM yyyy' } },
      validate: (v, { siblingData }) => (siblingData as { soort?: string }).soort === 'maandelijks' || Boolean(v) || 'Kies een datum' },
    { type: 'row', fields: [
      { name: 'hoeveelste', type: 'select', label: 'De hoeveelste', admin: { condition: maandelijks, width: '50%' }, options: [{ label: 'Eerste', value: '1' }, { label: 'Tweede', value: '2' }, { label: 'Derde', value: '3' }, { label: 'Vierde', value: '4' }, { label: 'Laatste', value: 'laatste' }],
        validate: (v: unknown, { siblingData }: { siblingData: unknown }) => (siblingData as { soort?: string }).soort !== 'maandelijks' || Boolean(v) || 'Kies de hoeveelste' },
      { name: 'weekdag', type: 'select', label: 'Dag', admin: { condition: maandelijks, width: '50%' }, options: WEEK.map((d) => ({ label: d, value: d })),
        validate: (v: unknown, { siblingData }: { siblingData: unknown }) => (siblingData as { soort?: string }).soort !== 'maandelijks' || Boolean(v) || 'Kies een dag' },
    ] },
    { name: 'nietInMaanden', type: 'select', hasMany: true, label: 'Niet in deze maanden', admin: { condition: maandelijks }, options: ['januari', 'februari', 'maart', 'april', 'mei', 'juni', 'juli', 'augustus', 'september', 'oktober', 'november', 'december'].map((m, i) => ({ label: m, value: String(i + 1) })) },
    { type: 'row', fields: [tijdVeld('begint', 'Begint om', { required: true }), tijdVeld('eindigt', 'Eindigt om')] },
    { name: 'samenvatting', type: 'textarea', label: 'In het kort', required: true, admin: { rows: 3 } },
    { name: 'tekst', type: 'textarea', label: 'Praktisch (mag leeg)', admin: { rows: 3, description: 'Bijvoorbeeld: aanmelden, prijs, wat er te eten is.' } },
    { name: 'gratis', type: 'checkbox', label: 'De toegang is gratis' },
    fotoVeld('foto', 'Foto of affiche (mag leeg)'),
    slugVeld('titel'),
  ],
}

export const Vacatures: CollectionConfig = {
  slug: 'vacatures',
  labels: { singular: 'Vacature', plural: 'Vacatures' },
  admin: { group: 'Wat er speelt', useAsTitle: 'titel', defaultColumns: ['titel', 'uren', '_status'], ...voorbeeldVan(() => '/vacatures') },
  access: inhoud, versions: drafts, hooks: verversHooks,
  fields: [
    { type: 'row', fields: [{ name: 'titel', type: 'text', label: 'Functie', required: true }, { name: 'uren', type: 'text', label: 'Uren', required: true }] },
    { name: 'tekst', type: 'textarea', label: 'Wie zoeken jullie?', required: true, admin: { rows: 5 } },
    { name: 'aanbod', type: 'array', label: 'Wat bieden jullie?', labels: { singular: 'Punt', plural: 'Punten' }, fields: [{ name: 'regel', type: 'text', label: 'Punt', required: true }] },
  ],
}

const blokken: Block[] = [
  { slug: 'tekst', labels: { singular: 'Tekst', plural: 'Tekst' }, fields: [{ name: 'tekst', type: 'richText', label: 'Tekst', required: true }] },
  { slug: 'fotoTekst', labels: { singular: 'Foto met tekst', plural: 'Foto met tekst' }, fields: [
    fotoVeld('foto', 'Foto', { required: true }), { name: 'tekst', type: 'richText', label: 'Tekst', required: true },
    { name: 'kant', type: 'radio', label: 'Foto', defaultValue: 'links', options: [{ label: 'Links', value: 'links' }, { label: 'Rechts', value: 'rechts' }] },
  ] },
  { slug: 'fotostrook', labels: { singular: 'Fotostrook', plural: 'Fotostroken' }, fields: [{ name: 'fotos', type: 'upload', relationTo: 'fotos', hasMany: true, label: 'Foto’s', required: true }] },
  { slug: 'knop', labels: { singular: 'Knop', plural: 'Knoppen' }, fields: [{ type: 'row', fields: [{ name: 'tekst', type: 'text', label: 'Tekst', required: true }, { name: 'link', type: 'text', label: 'Link', required: true }] }] },
]

/** Pages that exist in code; an own page may not hide them. */
export const VASTE_PADEN = ['admin', 'api', 'lunch', 'diner', 'dranken', 'verhaal', 'reserveren', 'agenda', 'nieuws', 'vacatures', 'contact', 'nieuwsbrief', 'privacy', 'en', 'voorbeeld', 'foto', 'merk', 'textuur']

export const Paginas: CollectionConfig = {
  slug: 'paginas',
  labels: { singular: 'Eigen pagina', plural: 'Eigen pagina’s' },
  admin: { group: 'Website', useAsTitle: 'titel', defaultColumns: ['titel', 'slug', '_status'], description: 'Maak zelf een extra pagina, bijvoorbeeld voor groepen of een menu met kerst. Bouw hem op uit blokken.', ...voorbeeldVan((d) => `/${d.slug || ''}`) },
  access: inhoud, versions: drafts, hooks: verversHooks,
  fields: [
    { type: 'tabs', tabs: [
      { label: 'Pagina', fields: [
        { name: 'titel', type: 'text', label: 'Titel', required: true },
        { name: 'intro', type: 'textarea', label: 'Inleiding (mag leeg)', admin: { rows: 3 } },
        { name: 'blokken', type: 'blocks', label: 'Blokken', labels: { singular: 'Blok', plural: 'Blokken' }, blocks: blokken },
      ] },
      seoTab('deze pagina', false),
    ] },
    { ...slugVeld('titel'), validate: (v: unknown) => !VASTE_PADEN.includes(String(v)) || 'Dit webadres is al in gebruik. Kies een andere naam.' } as CollectionConfig['fields'][number],
    { name: 'inMenu', type: 'checkbox', label: 'Link onderaan de site', admin: { position: 'sidebar' } },
  ],
}

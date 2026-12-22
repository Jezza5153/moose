import type { Condition, GlobalConfig } from 'payload'
import { WEEK } from '../../lib/datum'
import { onderdeel, veldEigenaren } from '../toegang'
import { fotoVeld, tijdVeld } from '../velden'
import { naOnderdeel } from '../ververs'

const alsOpen: Condition = (_d, rij) => Boolean(rij?.open)
const alleenEigenaren = { update: veldEigenaren }

export const Instellingen: GlobalConfig = {
  slug: 'instellingen',
  label: 'Zaak en contact',
  access: onderdeel,
  admin: { group: 'Zaak' },
  versions: { max: 20 },
  hooks: { afterChange: [naOnderdeel] },
  fields: [{ type: 'tabs', tabs: [
    { label: 'Naam en logo', fields: [
      { type: 'row', fields: [
        { name: 'naam', type: 'text', label: 'Naam', required: true, access: alleenEigenaren },
        { name: 'ondertitel', type: 'text', label: 'Wat voor zaak', required: true, access: alleenEigenaren, admin: { description: 'Staat onder de naam, bijvoorbeeld: Grand Café & Eethuys.' } },
      ] },
      { name: 'omschrijving', type: 'textarea', label: 'In één of twee zinnen', required: true, admin: { description: 'Onderaan elke pagina, en bij het delen op bijvoorbeeld WhatsApp.' } },
      { name: 'logo', type: 'radio', label: 'Logo', defaultValue: '2', access: alleenEigenaren, admin: { layout: 'vertical', description: 'Kies er een en bekijk de site: zo zie je meteen hoe het staat.' }, options: [
        { label: 'Voorstel 1: naam met klein gouden trompetje erboven', value: '1' },
        { label: 'Voorstel 2: rond monogram LL met de naam ernaast', value: '2' },
        { label: 'Voorstel 3: sierlijke handgeschreven letters', value: '3' },
      ] },
      fotoVeld('eigenLogo', 'Of upload je eigen logo', { description: 'Gaat voor op het voorstel hierboven. Het liefst een SVG of een PNG zonder achtergrond.' }),
      { name: 'sinds', type: 'number', label: 'Sinds', required: true, defaultValue: 1991 },
    ] },
    { label: 'Contact', fields: [
      { type: 'row', fields: [{ name: 'telefoon', type: 'text', label: 'Telefoon', required: true }, { name: 'email', type: 'email', label: 'E-mail', required: true }] },
      { type: 'row', fields: [{ name: 'straat', type: 'text', label: 'Straat en nummer', required: true }, { name: 'postcode', type: 'text', label: 'Postcode', required: true }, { name: 'plaats', type: 'text', label: 'Plaats', required: true }] },
      { name: 'nabij', type: 'text', label: 'Vlak bij', required: true },
      { name: 'kaartUrl', type: 'text', label: 'Link naar Google Maps', required: true },
      { type: 'row', fields: [{ name: 'instagram', type: 'text', label: 'Instagram (hele link)' }, { name: 'facebook', type: 'text', label: 'Facebook (hele link)' }] },
    ] },
    { label: 'Mededeling', name: 'aankondiging', description: 'Een balkje boven aan elke pagina. Handig bij een besloten avond of als er iets bijzonders is.', fields: [
      { name: 'tonen', type: 'checkbox', label: 'Laat de mededeling zien', defaultValue: false },
      { name: 'tekst', type: 'text', label: 'Tekst', maxLength: 140 },
      { name: 'link', type: 'text', label: 'Link (mag leeg)', admin: { placeholder: '/nieuws/...' } },
    ] },
    { label: 'Reserveren', fields: [
      { name: 'boekeerlijkId', type: 'text', label: 'BoekEerlijk-nummer van de zaak', access: alleenEigenaren, admin: { description: 'Hiermee opent de reserveerknop jullie eigen BoekEerlijk. Leeg = de knop laat het telefoonnummer zien.' } },
      { name: 'boekeerlijkUrl', type: 'text', label: 'Losse reserveerpagina', access: alleenEigenaren },
    ] },
  ] }],
}

export const Openingstijden: GlobalConfig = {
  slug: 'openingstijden',
  label: 'Openingstijden en vakantie',
  access: onderdeel,
  admin: { group: 'Zaak', description: 'De website rekent zelf uit of jullie nu open zijn. Vergeet niet om dezelfde dagen ook in BoekEerlijk en op Google aan te passen.' },
  versions: { max: 30 },
  hooks: { afterChange: [naOnderdeel] },
  fields: [
    {
      name: 'uitzonderingen', type: 'array', label: 'Vakantie, feestdagen en andere afwijkende dagen', labels: { singular: 'Afwijkende dag of periode', plural: 'Afwijkende dagen' },
      admin: { components: { RowLabel: '/cms/componenten/RijLabels#UitzonderingLabel' }, initCollapsed: true, description: 'Deze gaan altijd voor de gewone week. Voorbije dagen mag je laten staan of weggooien.' },
      fields: [
        { type: 'row', fields: [
          { name: 'van', type: 'date', label: 'Van', required: true, admin: { width: '50%', date: { pickerAppearance: 'dayOnly', displayFormat: 'd MMMM yyyy' } } },
          { name: 'tot', type: 'date', label: 'Tot en met', required: true, admin: { width: '50%', date: { pickerAppearance: 'dayOnly', displayFormat: 'd MMMM yyyy' } },
            validate: (waarde, { siblingData }) => {
              if (!waarde) return 'Vul een datum in (bij één dag: dezelfde datum)'
              const van = (siblingData as { van?: string }).van
              return !van || new Date(waarde) >= new Date(van) || 'Deze datum ligt vóór de begindatum'
            } },
        ] },
        { name: 'open', type: 'checkbox', label: 'We zijn deze dagen wél open, maar op andere tijden', defaultValue: false },
        { type: 'row', fields: [
          tijdVeld('opent', 'Open vanaf', { condition: alsOpen, required: true }),
          tijdVeld('sluit', 'Tot', { condition: alsOpen, required: true }),
        ] },
        { name: 'reden', type: 'text', label: 'Waarom (zien gasten)', admin: { placeholder: 'vakantie' } },
      ],
    },
    {
      name: 'dagen', type: 'array', label: 'Gewone week', labels: { singular: 'Dag', plural: 'Dagen' }, required: true, minRows: 7, maxRows: 7,
      admin: { components: { RowLabel: '/cms/componenten/RijLabels#DagLabel' }, initCollapsed: true, isSortable: false },
      defaultValue: WEEK.map((dag) => ({ dag, open: false })),
      fields: [
        { name: 'dag', type: 'select', label: 'Dag', required: true, options: WEEK.map((d) => ({ label: d[0].toUpperCase() + d.slice(1), value: d })), admin: { readOnly: true } },
        { name: 'open', type: 'checkbox', label: 'Open' },
        { type: 'row', fields: [
          tijdVeld('van', 'Van', { condition: alsOpen, required: true }),
          tijdVeld('tot', 'Tot', { condition: alsOpen, required: true }),
        ] },
      ],
    },
    { name: 'zondagenBeperkt', type: 'checkbox', label: 'Op zondag alleen open op de eerste en de laatste zondag van de maand', defaultValue: true },
    { name: 'toelichting', type: 'text', label: 'Extra regel bij de openingstijden (mag leeg)', admin: { placeholder: 'De keuken sluit om 21.00 uur' } },
  ],
}

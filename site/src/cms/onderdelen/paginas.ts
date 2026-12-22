import type { GlobalConfig } from 'payload'
import { onderdeel } from '../toegang'
import { fotoVeld, regelsVeld, seoTab } from '../velden'
import { naOnderdeel } from '../ververs'
import { voorbeeld } from '../voorbeeld'

const basis = { access: onderdeel, versions: { drafts: { autosave: { interval: 1500 } }, max: 30 }, hooks: { afterChange: [naOnderdeel] } } satisfies Partial<GlobalConfig>
const ALINEA = 'Een lege regel begint een nieuwe alinea.'

export const Startpagina: GlobalConfig = {
  slug: 'startpagina', label: 'Startpagina', ...basis,
  admin: { group: 'Website', ...voorbeeld('/') },
  fields: [{ type: 'tabs', tabs: [
    { label: 'Bovenaan', fields: [
      fotoVeld('heroFoto', 'Grote foto in het raam', { required: true, description: 'Het liefst een lichte, liggende foto van minstens 1600 pixels breed.' }),
      { name: 'heroTekst', type: 'textarea', label: 'Welkomsttekst', required: true, admin: { rows: 4 } },
    ] },
    { label: 'Eten en drinken', fields: [
      { type: 'row', fields: [{ name: 'deurenTitel', type: 'text', label: 'Kop', required: true }, { name: 'deurenTekst', type: 'text', label: 'Regel eronder', required: true }] },
      { name: 'deuren', type: 'array', label: 'Drie vakken', labels: { singular: 'Vak', plural: 'Vakken' }, minRows: 1, maxRows: 3, admin: { initCollapsed: true, components: { RowLabel: '/cms/componenten/RijLabels#TitelLabel' } }, fields: [
        { name: 'titel', type: 'text', label: 'Titel', required: true },
        { name: 'tekst', type: 'textarea', label: 'Tekst', required: true, admin: { rows: 2 } },
        fotoVeld('foto', 'Foto', { required: true }),
        { type: 'row', fields: [{ name: 'link', type: 'text', label: 'Link', required: true }, { name: 'linkTekst', type: 'text', label: 'Tekst op de link', required: true }] },
      ] },
    ] },
    { label: 'Verhaal en foto’s', fields: [
      { name: 'verhaalTitel', type: 'text', label: 'Kop', required: true },
      { name: 'verhaalTekst', type: 'textarea', label: 'Tekst', required: true, admin: { rows: 8, description: ALINEA } },
      fotoVeld('verhaalFoto', 'Foto', { required: true }),
      { name: 'fotos', type: 'upload', relationTo: 'fotos', hasMany: true, label: 'Fotostrook', admin: { description: 'Vier tot acht foto’s. Sleep om de volgorde te veranderen.' } },
    ] },
    { label: 'Reserveren en avonden', fields: [
      { name: 'reserverenTitel', type: 'text', label: 'Kop bij reserveren', required: true },
      regelsVeld('reserverenRegels', 'Regels bij reserveren', 'Regel'),
      { type: 'row', fields: [{ name: 'avondenTitel', type: 'text', label: 'Kop bij de avonden', required: true }, { name: 'avondenTekst', type: 'text', label: 'Regel eronder', required: true }] },
    ] },
    seoTab('de startpagina'),
  ] }],
}

export const Verhaal: GlobalConfig = {
  slug: 'verhaal', label: 'Ons verhaal', ...basis,
  admin: { group: 'Website', ...voorbeeld('/verhaal') },
  fields: [{ type: 'tabs', tabs: [
    { label: 'Verhaal', fields: [
      { name: 'titel', type: 'text', label: 'Kop', required: true },
      { name: 'intro', type: 'textarea', label: 'Tekst', required: true, admin: { rows: 10, description: ALINEA } },
      fotoVeld('foto', 'Foto', { required: true }),
      { type: 'row', fields: [{ name: 'broodTitel', type: 'text', label: 'Kop bij Herman Brood', required: true }] },
      { name: 'broodTekst', type: 'textarea', label: 'Het verhaal van Herman Brood', required: true, admin: { rows: 5 } },
    ] },
    { label: 'Door de jaren heen', fields: [
      { name: 'kroniek', type: 'array', label: 'Jaartallen', labels: { singular: 'Jaartal', plural: 'Jaartallen' }, admin: { initCollapsed: true, components: { RowLabel: '/cms/componenten/RijLabels#JaarLabel' } }, fields: [
        { type: 'row', fields: [{ name: 'jaar', type: 'text', label: 'Jaar', required: true, admin: { width: '30%' } }, { name: 'titel', type: 'text', label: 'Titel', required: true, admin: { width: '70%' } }] },
        { name: 'tekst', type: 'textarea', label: 'Tekst', required: true, admin: { rows: 3 } },
      ] },
    ] },
    { label: 'Weetjes', fields: [
      { name: 'weetjes', type: 'array', label: 'Weetjes', labels: { singular: 'Weetje', plural: 'Weetjes' }, admin: { initCollapsed: true, components: { RowLabel: '/cms/componenten/RijLabels#TitelLabel' } }, fields: [
        { name: 'titel', type: 'text', label: 'Titel', required: true },
        { name: 'tekst', type: 'textarea', label: 'Tekst', required: true, admin: { rows: 4 } },
        fotoVeld('foto', 'Foto (mag leeg)'),
      ] },
    ] },
    seoTab('het verhaal'),
  ] }],
}

export const Vragen: GlobalConfig = {
  slug: 'vragen', label: 'Vragen van gasten', ...basis,
  admin: { group: 'Website', description: 'Een vraag zonder antwoord staat niet op de site. Vul het antwoord in en hij verschijnt vanzelf op de juiste pagina.' },
  fields: [
    { name: 'lijst', type: 'array', label: 'Vragen', labels: { singular: 'Vraag', plural: 'Vragen' }, admin: { initCollapsed: true, components: { RowLabel: '/cms/componenten/RijLabels#VraagLabel' } }, fields: [
      { name: 'vraag', type: 'text', label: 'Vraag', required: true },
      { name: 'antwoord', type: 'textarea', label: 'Antwoord', admin: { rows: 3, description: 'Plak je een webadres, dan maken wij er een link van.' } },
      { name: 'op', type: 'select', hasMany: true, required: true, label: 'Op welke pagina', options: [
        { label: 'Startpagina', value: 'start' }, { label: 'Lunch', value: 'lunch' }, { label: 'Diner', value: 'diner' }, { label: 'Dranken', value: 'dranken' },
        { label: 'Ons verhaal', value: 'verhaal' }, { label: 'Reserveren', value: 'reserveren' }, { label: 'Contact', value: 'contact' },
      ] },
    ] },
  ],
}

export const VacaturesPagina: GlobalConfig = {
  slug: 'vacatures-pagina', dbName: 'vacatures_pagina', label: 'Vacaturepagina', ...basis,
  admin: { group: 'Website', ...voorbeeld('/vacatures') },
  fields: [
    { name: 'intro', type: 'textarea', label: 'Inleiding', required: true },
    { type: 'row', fields: [{ name: 'contactNaam', type: 'text', label: 'Solliciteren bij', required: true }, { name: 'contactEmail', type: 'email', label: 'E-mailadres', required: true }] },
  ],
}

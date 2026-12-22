import { APIError, type CollectionConfig } from 'payload'
import { bevestigNaToevoegen } from '../../nieuwsbrief/aanmelden'
import { eindpunten } from '../../nieuwsbrief/eindpunten'
import { eigenaren, niemand } from '../toegang'
import { fotoVeld } from '../velden'

const datumtijd = { pickerAppearance: 'dayAndTime', displayFormat: 'd MMMM yyyy HH:mm' } as const

export const Nieuwsbrieven: CollectionConfig = {
  slug: 'nieuwsbrieven',
  labels: { singular: 'Nieuwsbrief', plural: 'Nieuwsbrieven' },
  admin: { group: 'Nieuwsbrief', useAsTitle: 'onderwerp', defaultColumns: ['onderwerp', 'status', 'verzondenOp', 'aantalVerzonden'], description: 'Schrijf een brief, bekijk het voorbeeld, stuur hem eerst naar jezelf en dan pas naar iedereen.' },
  access: { read: eigenaren, create: eigenaren, update: eigenaren, delete: eigenaren },
  hooks: {
    beforeChange: [
      ({ operation, originalDoc, req, data }) => {
        // New, or a copy of a sent letter (which also arrives as "create"): always a fresh draft.
        if (operation === 'create') return { ...data, status: 'concept', verzondenOp: null, begonnenOp: null, aantalVerzonden: 0, aantalMislukt: 0 }
        if (originalDoc.status !== 'concept' && !req.context.versturen) throw new APIError('Deze nieuwsbrief is al verstuurd en kan niet meer veranderen. Maak een kopie voor een nieuwe.', 409, undefined, true)
        return data
      },
    ],
    beforeDelete: [
      async ({ id, req }) => {
        const brief = await req.payload.findByID({ collection: 'nieuwsbrieven', id, req })
        if (brief.status !== 'concept') throw new APIError('Een verstuurde nieuwsbrief blijft bewaard.', 409, undefined, true)
      },
    ],
  },
  endpoints: eindpunten,
  fields: [
    { name: 'acties', type: 'ui', admin: { components: { Field: '/cms/componenten/NieuwsbriefActies#NieuwsbriefActies' } } },
    { name: 'onderwerp', type: 'text', label: 'Onderwerp', required: true, maxLength: 90, admin: { description: 'Dit zien mensen in hun mailbox. Kort en gezellig werkt het best.' } },
    { name: 'voorregel', type: 'text', label: 'Regel achter het onderwerp', maxLength: 120, admin: { description: 'De meeste mailprogramma’s laten deze regel ook zien.' } },
    fotoVeld('foto', 'Foto bovenaan (mag leeg)'),
    { name: 'inhoud', type: 'richText', label: 'Brief', required: true },
    { type: 'row', fields: [
      { name: 'knopTekst', type: 'text', label: 'Knop (mag leeg)', admin: { placeholder: 'Reserveer een tafel' } },
      { name: 'knopLink', type: 'text', label: 'Link van de knop', admin: { placeholder: '/reserveren' } },
    ] },
    { name: 'toonAgenda', type: 'checkbox', label: 'Zet de komende avonden er vanzelf onder', defaultValue: true },
    { name: 'status', type: 'select', label: 'Status', defaultValue: 'concept', required: true, options: [{ label: 'Concept', value: 'concept' }, { label: 'Wordt verstuurd', value: 'bezig' }, { label: 'Verstuurd', value: 'verzonden' }], admin: { position: 'sidebar', readOnly: true }, access: { create: () => false, update: () => false } },
    { name: 'verzondenOp', type: 'date', label: 'Verstuurd op', admin: { position: 'sidebar', readOnly: true, date: datumtijd }, access: { create: () => false, update: () => false } },
    { name: 'aantalVerzonden', type: 'number', label: 'Aantal verstuurd', defaultValue: 0, admin: { position: 'sidebar', readOnly: true }, access: { create: () => false, update: () => false } },
    { name: 'aantalMislukt', type: 'number', label: 'Niet gelukt', defaultValue: 0, admin: { position: 'sidebar', readOnly: true }, access: { create: () => false, update: () => false } },
    { name: 'begonnenOp', type: 'date', admin: { hidden: true }, access: { create: () => false, update: () => false } },
  ],
}

export const Abonnees: CollectionConfig = {
  slug: 'abonnees',
  labels: { singular: 'Abonnee', plural: 'Abonnees' },
  admin: { group: 'Nieuwsbrief', useAsTitle: 'email', defaultColumns: ['email', 'voornaam', 'status', 'aangemeldOp'], listSearchableFields: ['email', 'voornaam'], description: 'Iedereen bevestigt zelf per mail. Voeg je iemand met de hand toe, dan krijgt diegene ook eerst zo’n mail. Dat hoort zo volgens de privacywet.' },
  access: { read: eigenaren, create: eigenaren, update: eigenaren, delete: eigenaren },
  defaultSort: '-createdAt',
  hooks: {
    afterChange: [bevestigNaToevoegen],
    // "Vergeet mij": deleting a reader also removes the record of what was sent to them.
    beforeDelete: [async ({ id, req }) => void (await req.payload.delete({ collection: 'verzendingen', where: { abonnee: { equals: id } }, req }))],
  },
  fields: [
    { name: 'email', type: 'email', label: 'E-mail', required: true, unique: true, index: true, hooks: { beforeValidate: [({ value }) => (typeof value === 'string' ? value.trim().toLowerCase() : value)] }, access: { update: () => false } },
    { name: 'voornaam', type: 'text', label: 'Voornaam', maxLength: 60 },
    { name: 'status', type: 'select', label: 'Status', required: true, defaultValue: 'wacht', index: true,
      // Nobody can be switched to "active" by hand: only the reader's own click does that.
      access: { create: () => false, update: () => false },
      options: [{ label: 'Wacht op bevestiging', value: 'wacht' }, { label: 'Actief', value: 'actief' }, { label: 'Uitgeschreven', value: 'uitgeschreven' }, { label: 'Mail komt niet aan', value: 'onbereikbaar' }] },
    { name: 'bron', type: 'text', label: 'Aangemeld via', defaultValue: 'met de hand toegevoegd', admin: { readOnly: true } },
    { name: 'toestemming', type: 'text', label: 'Waar zei deze persoon ja op', admin: { readOnly: true } },
    { type: 'row', fields: [
      { name: 'aangemeldOp', type: 'date', label: 'Aangemeld', admin: { readOnly: true, date: datumtijd } },
      { name: 'bevestigdOp', type: 'date', label: 'Bevestigd', admin: { readOnly: true, date: datumtijd } },
      { name: 'uitgeschrevenOp', type: 'date', label: 'Uitgeschreven', admin: { readOnly: true, date: datumtijd } },
    ] },
    { name: 'laatsteBevestigingsmail', type: 'date', admin: { hidden: true } },
  ],
}

/** One row per reader per letter. It guarantees that nobody ever gets the same letter twice. */
export const Verzendingen: CollectionConfig = {
  slug: 'verzendingen',
  labels: { singular: 'Verzending', plural: 'Verzendingen' },
  admin: { hidden: true },
  access: { read: eigenaren, create: niemand, update: niemand, delete: niemand },
  indexes: [{ fields: ['nieuwsbrief', 'abonnee'], unique: true }],
  fields: [
    { name: 'nieuwsbrief', type: 'relationship', relationTo: 'nieuwsbrieven', required: true, index: true },
    { name: 'abonnee', type: 'relationship', relationTo: 'abonnees', required: true, index: true },
    { name: 'status', type: 'select', required: true, defaultValue: 'klaar', index: true, options: ['klaar', 'verzonden', 'mislukt', 'overgeslagen'] },
    { name: 'fout', type: 'text' },
  ],
}

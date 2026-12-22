import type { ArrayField, Condition, Field, Tab, TextFieldSingleValidation } from 'payload'

export const seoTab = (pagina: string, verplicht = true): Tab => ({
  label: 'Google',
  name: 'seo',
  description: `Zo staat ${pagina} in Google. Jeremy houdt dit bij, maar je mag het gerust aanpassen.`,
  fields: [
    { name: 'titel', type: 'text', label: 'Titel in Google', required: verplicht, maxLength: 70, admin: { description: `Houd het onder de 60 tekens, anders kapt Google hem af.${verplicht ? '' : ' Leeg laten mag, dan gebruiken we de titel van de pagina.'}` } },
    { name: 'omschrijving', type: 'textarea', label: 'Omschrijving in Google', required: verplicht, maxLength: 170, admin: { description: 'Een of twee zinnen, onder de 155 tekens.' } },
  ],
})

export const fotoVeld = (name: string, label: string, extra: { required?: boolean; description?: string; condition?: Condition } = {}): Field => ({
  name, type: 'upload', relationTo: 'fotos', label, required: extra.required ?? false,
  admin: { description: extra.description, condition: extra.condition },
})

const tijd: TextFieldSingleValidation = (waarde) => !waarde || /^([01]\d|2[0-3]):[0-5]\d$|^24:00$/.test(waarde) || 'Schrijf een tijd als 10:30'
const verplichteTijd: TextFieldSingleValidation = (waarde, opties) => (waarde ? tijd(waarde, opties) : 'Vul een tijd in, bijvoorbeeld 10:30')

export const tijdVeld = (name: string, label: string, extra: { condition?: Condition; required?: boolean } = {}): Field => ({
  name, type: 'text', label, required: extra.required ?? false, validate: extra.required ? verplichteTijd : tijd,
  admin: { placeholder: '10:30', width: '50%', condition: extra.condition },
})

export const maakSlug = (tekst: string) =>
  tekst.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/['’]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 70)

export const slugVeld = (van: string): Field => ({
  name: 'slug', type: 'text', label: 'Webadres', unique: true, index: true,
  admin: { position: 'sidebar', description: 'Wordt vanzelf gemaakt. Verander dit liever niet meer als de pagina al online staat.' },
  hooks: { beforeValidate: [({ value, data }) => maakSlug(value || String(data?.[van] ?? ''))] },
})

/** Sections with dishes: the heart of the three menus. */
export const sectiesVeld: ArrayField = {
  name: 'secties', type: 'array', label: 'Rubrieken', labels: { singular: 'Rubriek', plural: 'Rubrieken' }, required: true, minRows: 1,
  admin: { initCollapsed: true, components: { RowLabel: '/cms/componenten/RijLabels#SectieLabel' }, description: 'Sleep aan de puntjes om de volgorde te veranderen.' },
  fields: [
    { type: 'row', fields: [
      { name: 'titel', type: 'text', label: 'Naam van de rubriek', required: true },
      { name: 'intro', type: 'text', label: 'Regel eronder (mag leeg)' },
    ] },
    {
      name: 'gerechten', type: 'array', label: 'Gerechten', labels: { singular: 'Gerecht', plural: 'Gerechten' },
      admin: { initCollapsed: true, components: { RowLabel: '/cms/componenten/RijLabels#GerechtLabel' } },
      fields: [
        { type: 'row', fields: [
          { name: 'naam', type: 'text', label: 'Naam', required: true, admin: { width: '70%' } },
          { name: 'prijs', type: 'number', label: 'Prijs in euro', min: 0, max: 999, admin: { width: '30%', step: 0.05, placeholder: '23.50' } },
        ] },
        { name: 'omschrijving', type: 'textarea', label: 'Omschrijving', admin: { rows: 2 } },
        { type: 'row', fields: [
          { name: 'vega', type: 'checkbox', label: 'Vegetarisch (of kan vegetarisch)', admin: { width: '33%' } },
          { name: 'favoriet', type: 'checkbox', label: 'Huisfavoriet', admin: { width: '33%', description: 'Komt ook op de startpagina.' } },
          { name: 'voorTwee', type: 'checkbox', label: 'Voor 2 personen', admin: { width: '33%' } },
        ] },
        { type: 'row', fields: [
          { name: 'label', type: 'text', label: 'Knipoog', admin: { width: '60%', description: 'Bijvoorbeeld: Wereldberoemd in heel Amersfoort' } },
          { name: 'verborgen', type: 'checkbox', label: 'Nu even niet op de kaart', admin: { width: '40%', description: 'Verbergt het gerecht zonder het weg te gooien.' } },
        ] },
        { name: 'extras', type: 'array', label: 'Andere maten of varianten', labels: { singular: 'Variant', plural: 'Varianten' }, admin: { initCollapsed: true }, fields: [
          { type: 'row', fields: [
            { name: 'label', type: 'text', label: 'Omschrijving', required: true, admin: { placeholder: 'Als maaltijdsalade' } },
            { name: 'prijs', type: 'number', label: 'Prijs in euro', required: true, min: 0, max: 999, admin: { step: 0.05 } },
          ] },
        ] },
      ],
    },
  ],
}

export const regelsVeld = (name: string, label: string, enkel: string, description?: string): Field => ({
  name, type: 'array', label, labels: { singular: enkel, plural: label }, admin: { description, initCollapsed: false },
  fields: [{ name: 'regel', type: 'textarea', label: enkel, required: true, admin: { rows: 2 } }],
})

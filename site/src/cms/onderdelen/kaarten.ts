import type { GlobalConfig } from 'payload'
import { onderdeel } from '../toegang'
import { fotoVeld, regelsVeld, sectiesVeld, seoTab } from '../velden'
import { naOnderdeel } from '../ververs'
import { voorbeeld } from '../voorbeeld'

const kaart = (soort: 'lunch' | 'diner' | 'dranken', label: string): GlobalConfig => ({
  slug: `kaart-${soort}`,
  dbName: `kaart_${soort}`,
  label,
  access: onderdeel,
  admin: { group: 'De kaart', description: 'Pas de kaart aan en klik op "Publiceren". Alleen iets met prijzen? Dat gaat sneller via "Prijzen aanpassen" op het beginscherm.', ...voorbeeld(`/${soort}`) },
  versions: { drafts: { autosave: { interval: 1500 } }, max: 40 },
  hooks: { afterChange: [naOnderdeel] },
  fields: [{ type: 'tabs', tabs: [
    { label: 'De kaart', fields: [sectiesVeld, regelsVeld('notities', 'Regels onderaan', 'Regel', 'Bijvoorbeeld over allergieën en glutenvrij brood.')] },
    { label: 'Bovenaan de pagina', fields: [
      { name: 'titel', type: 'text', label: 'Titel', required: true },
      { name: 'ondertitel', type: 'text', label: 'Wanneer (kleine regel)' },
      { name: 'intro', type: 'textarea', label: 'Korte inleiding' },
      fotoVeld('foto', 'Foto'),
    ] },
    seoTab('deze kaart'),
  ] }],
})

export const kaarten = [kaart('lunch', 'Lunchkaart'), kaart('diner', 'Dinerkaart'), kaart('dranken', 'Drankenkaart')]

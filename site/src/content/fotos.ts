/** Lazy Louis' own photos (from lazylouis.nl). The CMS seeds its photo library from this list. */
import type { Foto } from '../lib/types'

type Bron = Omit<Foto, 'url'>
const f = (alt: string, extra: Partial<Bron> = {}): Bron => ({ alt, width: 1024, height: 683, ...extra })

export const FOTOS = {
  'bar-met-saxofoon': f('De bar van Lazy Louis met messing tapkranen, volle flessenkasten en een saxofoon aan de muur', { focusX: 50, focusY: 60 }),
  'barman-lacht': f('Lachende barman van Lazy Louis achter de koperen tap', { focusX: 58, focusY: 30 }),
  'barman-tapt': f('Barman tapt een biertje achter de lange bar'),
  'biertje-tappen': f('Een biertje wordt getapt uit de messing tapkraan'),
  'de-bar': f('De lange bar met verlichte flessenkasten en glazen'),
  'speciaalbier-op-de-bar': f('Een versgetapt speciaalbier op de glanzende bar', { focusX: 72, focusY: 40 }),
  'gouden-spiegel': f('Grote spiegel met gouden lijst boven het dressoir, met grammofoon en jazzportretten'),
  'grammofoon-hondje': f('De oude grammofoon met het luisterende hondje', { focusX: 60, focusY: 60 }),
  'houten-saxofonist': f('De levensgrote houten saxofonist van Lazy Louis', { focusX: 62, focusY: 45 }),
  'houten-saxofonist-profiel': f('De houten saxofonist van opzij, midden in het café', { focusX: 35, focusY: 45 }),
  'gedekte-tafel-wijn': f('Gedekte tafel met een fles rode wijn en glazen'),
  'saxofoon-aan-tafel': f('Wijnglazen op tafel met een koperen saxofoon op de achtergrond'),
  'proeverij-parmaham': f('Bord met parmaham, kroketjes en tomaat', { focusX: 45, focusY: 58 }),
  'broodje-kip-ei': f('Meergranenbroodje met kip, geroosterde paprika en ei', { focusX: 50, focusY: 50 }),
  'broodje-ei-parmaham': f('Meergranenbroodje met roerei en ham', { focusX: 50, focusY: 55 }),
  'dessert-sinaasappel': f('Dessert met cake, sinaasappel en verse munt', { focusX: 42, focusY: 55 }),
  'kok-maakt-bord-op': f('De kok maakt een bord op in de keuken', { height: 1536, focusX: 50, focusY: 45 }),
} satisfies Record<string, Bron>

export type FotoNaam = keyof typeof FOTOS
export const foto = (naam: FotoNaam): Foto => ({ url: `/foto/${naam}.jpg`, ...FOTOS[naam] })

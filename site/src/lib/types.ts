/** What the pages render. The CMS and the built-in default content both end up in these shapes. */
export type Foto = { url: string; alt: string; width: number; height: number; focusX?: number; focusY?: number }

export type Dag = 'maandag' | 'dinsdag' | 'woensdag' | 'donderdag' | 'vrijdag' | 'zaterdag' | 'zondag'
export type DagUren = { dag: Dag; open: boolean; van?: string | null; tot?: string | null }
export type Uitzondering = {
  van: string // YYYY-MM-DD
  tot: string // YYYY-MM-DD, inclusive
  open: boolean
  opent?: string | null
  sluit?: string | null
  reden?: string | null
}
export type Openingstijden = {
  dagen: DagUren[]
  /** Sundays: only the first and the last of the month. */
  zondagenBeperkt: boolean
  uitzonderingen: Uitzondering[]
  toelichting?: string | null
}

export type Instellingen = {
  naam: string
  ondertitel: string
  sinds: number
  omschrijving: string
  telefoon: string
  email: string
  straat: string
  postcode: string
  plaats: string
  nabij: string
  kaartUrl: string
  instagram?: string | null
  facebook?: string | null
  boekeerlijkId?: string | null
  boekeerlijkUrl?: string | null
  logo: '1' | '2' | '3'
  eigenLogo?: Foto | null
  aankondiging?: { tonen: boolean; tekst?: string | null; link?: string | null } | null
}

export type Seo = { titel: string; omschrijving: string }

export type Gerecht = {
  naam: string
  prijs?: number | null
  omschrijving?: string | null
  vega?: boolean | null
  voorTwee?: boolean | null
  favoriet?: boolean | null
  label?: string | null
  extras?: { label: string; prijs: number }[] | null
  verborgen?: boolean | null
}
export type KaartSectie = { titel: string; intro?: string | null; gerechten: Gerecht[] }
export type KaartSoort = 'lunch' | 'diner' | 'dranken'
export type Kaart = {
  soort: KaartSoort
  titel: string
  ondertitel?: string | null
  intro?: string | null
  foto?: Foto | null
  secties: KaartSectie[]
  notities: string[]
  seo: Seo
  gewijzigdOp?: string | null
}

export type Knop = { tekst: string; link: string }
export type Startpagina = {
  heroFoto: Foto
  heroTekst: string
  deurenTitel: string
  deurenTekst: string
  deuren: { titel: string; tekst: string; foto: Foto; link: string; linkTekst: string }[]
  verhaalTitel: string
  verhaalTekst: string
  verhaalFoto: Foto
  reserverenTitel: string
  reserverenRegels: string[]
  avondenTitel: string
  avondenTekst: string
  fotos: Foto[]
  seo: Seo
}
export type Verhaal = {
  titel: string
  intro: string
  foto: Foto
  kroniek: { jaar: string; titel: string; tekst: string }[]
  broodTitel: string
  broodTekst: string
  weetjes: { titel: string; tekst: string; foto?: Foto | null }[]
  seo: Seo
}
export type AgendaItem = {
  titel: string
  slug: string
  soort: 'eenmalig' | 'maandelijks'
  datum?: string | null // YYYY-MM-DD for one-off evenings
  weekdag?: Dag | null
  hoeveelste?: '1' | '2' | '3' | '4' | 'laatste' | null
  nietInMaanden?: string[] | null
  begint: string
  eindigt?: string | null
  samenvatting: string
  tekst?: string | null
  gratis?: boolean | null
  foto?: Foto | null
}
export type RijkeTekst = Record<string, unknown>
export type Nieuwsbericht = {
  titel: string
  slug: string
  datum: string
  samenvatting: string
  inhoud: RijkeTekst
  foto?: Foto | null
}
export type VraagPlek = 'start' | 'lunch' | 'diner' | 'dranken' | 'verhaal' | 'reserveren' | 'contact'
export type Vraag = { vraag: string; antwoord?: string | null; op: VraagPlek[] }
export type Vacature = { titel: string; uren: string; tekst: string; aanbod: string[] }
export type VacaturesPagina = { intro: string; contactNaam: string; contactEmail: string }

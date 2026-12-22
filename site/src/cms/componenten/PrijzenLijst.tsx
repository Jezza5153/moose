'use client'
import { Button, toast } from '@payloadcms/ui'
import { useCallback, useEffect, useMemo, useState } from 'react'

type Extra = { id?: string; label: string; prijs: number }
type Gerecht = { id?: string; naam: string; prijs?: number | null; verborgen?: boolean; extras?: Extra[] }
type Sectie = { id?: string; titel: string; gerechten?: Gerecht[] }
type Kaart = { slug: string; titel: string; secties: Sectie[]; _status?: string; updatedAt?: string }
const SLUGS = ['kaart-lunch', 'kaart-diner', 'kaart-dranken'] as const

/** "23,5" or "23.50" -> 23.5; anything else -> null */
export const leesPrijs = (t: string): number | null => {
  const s = t.trim().replace(/^€\s*/, '').replace(',', '.')
  if (!/^\d{1,3}(\.\d{1,2})?$/.test(s)) return null
  return Number(s)
}
const toon = (n?: number | null) => (typeof n === 'number' ? n.toFixed(2).replace('.', ',') : '')

export function PrijzenLijst() {
  const [kaarten, zetKaarten] = useState<Kaart[] | null>(null)
  const [nieuw, zetNieuw] = useState<Record<string, string>>({})
  const [zoek, zetZoek] = useState('')
  const [bezig, zetBezig] = useState(false)

  const laad = useCallback(async () => {
    try {
      const uit = await Promise.all(SLUGS.map(async (slug) => {
        const res = await fetch(`/api/globals/${slug}?depth=0&draft=true`, { credentials: 'include', cache: 'no-store' })
        if (!res.ok) throw new Error(String(res.status))
        return { ...((await res.json()) as Kaart), slug }
      }))
      zetKaarten(uit)
      zetNieuw({})
    } catch {
      toast.error('De kaarten konden niet geladen worden. Ververs de pagina.')
    }
  }, [])
  useEffect(() => void laad(), [laad])
  useEffect(() => {
    if (!Object.keys(nieuw).length) return
    const waarschuw = (e: BeforeUnloadEvent) => e.preventDefault()
    window.addEventListener('beforeunload', waarschuw)
    return () => window.removeEventListener('beforeunload', waarschuw)
  }, [nieuw])

  const fout = useMemo(() => Object.values(nieuw).some((v) => leesPrijs(v) === null), [nieuw])
  const aantal = Object.keys(nieuw).length
  if (!kaarten) return <p className="ll-prijzen">Kaarten laden…</p>

  const zet = (sleutel: string, waarde: string, oud?: number | null) =>
    zetNieuw((n) => {
      const kopie = { ...n }
      if (leesPrijs(waarde) === oud) delete kopie[sleutel]
      else kopie[sleutel] = waarde
      return kopie
    })

  const bewaar = async () => {
    zetBezig(true)
    try {
      for (const k of kaarten) {
        if (!Object.keys(nieuw).some((s) => s.startsWith(`${k.slug}|`))) continue
        // Somebody else may have saved the same menu in the meantime; never overwrite that unseen.
        const nu = (await (await fetch(`/api/globals/${k.slug}?depth=0&draft=true`, { credentials: 'include', cache: 'no-store' })).json()) as Kaart
        if (nu.updatedAt !== k.updatedAt) throw new Error(`De ${k.titel.toLowerCase()}kaart is net door iemand anders aangepast. Ververs de pagina en probeer het opnieuw.`)
        const secties = k.secties.map((s, si) => ({
          ...s,
          gerechten: s.gerechten?.map((g, gi) => {
            const p = nieuw[`${k.slug}|${si}|${gi}`]
            return {
              ...g,
              prijs: p === undefined ? g.prijs : leesPrijs(p),
              extras: g.extras?.map((e, ei) => {
                const ep = nieuw[`${k.slug}|${si}|${gi}|${ei}`]
                return ep === undefined ? e : { ...e, prijs: leesPrijs(ep) }
              }),
            }
          }),
        }))
        const res = await fetch(`/api/globals/${k.slug}`, { method: 'POST', credentials: 'include', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ secties, _status: 'published' }) })
        if (!res.ok) throw new Error(`Opslaan van ${k.titel.toLowerCase()} lukte niet.`)
      }
      toast.success(`${aantal} ${aantal === 1 ? 'prijs' : 'prijzen'} aangepast. Ze staan nu op de site.`)
    } catch (e) {
      toast.error((e as Error).message)
    } finally {
      await laad()
      zetBezig(false)
    }
  }

  const veld = (sleutel: string, naam: string, oud?: number | null) => {
    const v = nieuw[sleutel] ?? toon(oud)
    const anders = sleutel in nieuw
    return (
      <span className="ll-prijs" data-anders={anders || undefined} data-fout={(anders && leesPrijs(v) === null) || undefined}>
        <span aria-hidden="true">€</span>
        <input inputMode="decimal" aria-label={`Prijs van ${naam}`} aria-invalid={anders && leesPrijs(v) === null} value={v} onChange={(e) => zet(sleutel, e.target.value, oud)} onFocus={(e) => e.target.select()} />
      </span>
    )
  }
  const past = (g: Gerecht) => g.naam.toLowerCase().includes(zoek.trim().toLowerCase())
  const klaar = kaarten.filter((k) => k._status === 'draft').map((k) => k.titel.toLowerCase())

  return (
    <div className="ll-prijzen">
      <header>
        <h1>Prijzen aanpassen</h1>
        <p>Typ de nieuwe prijzen en klik op opslaan. Ze staan dan meteen op de site.</p>
        {klaar.length ? <p className="ll-prijzen__let-op">Let op: bij {klaar.join(' en ')} staan nog wijzigingen klaar die niet gepubliceerd zijn. Sla je hier een prijs van die kaart op, dan gaan die ook online.</p> : null}
        <input type="search" className="ll-prijzen__zoek" placeholder="Zoek een gerecht" aria-label="Zoek een gerecht" value={zoek} onChange={(e) => zetZoek(e.target.value)} />
      </header>
      {kaarten.map((k) => (
        <section key={k.slug}>
          <h2>{k.titel}</h2>
          {k.secties.map((s, si) => {
            const rijen = (s.gerechten ?? []).map((g, gi) => ({ g, gi })).filter(({ g }) => past(g))
            return rijen.length ? (
              <div key={s.id ?? si} className="ll-prijzen__sectie">
                <h3>{s.titel}</h3>
                {rijen.map(({ g, gi }) => (
                  <div key={g.id ?? gi}>
                    <div className="ll-prijzen__rij"><span>{g.naam}{g.verborgen ? ' (staat uit)' : ''}</span>{veld(`${k.slug}|${si}|${gi}`, g.naam, g.prijs)}</div>
                    {g.extras?.map((e, ei) => <div key={e.id ?? ei} className="ll-prijzen__rij ll-prijzen__rij--extra"><span>{e.label}</span>{veld(`${k.slug}|${si}|${gi}|${ei}`, `${g.naam}, ${e.label}`, e.prijs)}</div>)}
                  </div>
                ))}
              </div>
            ) : null
          })}
        </section>
      ))}
      <footer className="ll-prijzen__balk">
        <span aria-live="polite">{fout ? 'Een prijs klopt nog niet. Schrijf hem als 23,50.' : aantal ? `${aantal} ${aantal === 1 ? 'prijs' : 'prijzen'} veranderd` : 'Nog niets veranderd'}</span>
        <Button disabled={!aantal || fout || bezig} onClick={() => void bewaar()}>{bezig ? 'Bezig…' : 'Opslaan en publiceren'}</Button>
        <Button buttonStyle="secondary" disabled={!aantal || bezig} onClick={() => zetNieuw({})}>Ongedaan maken</Button>
      </footer>
    </div>
  )
}

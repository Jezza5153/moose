import Image from 'next/image'
import type { ReactNode } from 'react'
import type { Foto as FotoType } from '../lib/types'

export function Foto({ foto, sizes, className, eerst = false, alt }: { foto: FotoType; sizes: string; className?: string; eerst?: boolean; alt?: string }) {
  return (
    <Image
      src={foto.url} alt={alt ?? foto.alt} width={foto.width} height={foto.height} sizes={sizes} className={className} quality={eerst ? 82 : 75}
      {...(eerst ? { loading: 'eager' as const, fetchPriority: 'high' as const } : {})}
      unoptimized={foto.url.endsWith('.svg')}
      style={foto.focusX !== undefined ? { objectPosition: `${foto.focusX}% ${foto.focusY ?? 50}%` } : undefined}
    />
  )
}

/** Scrolls sideways on a phone, so it must also be reachable with the keyboard. */
export const Fotostrook = ({ fotos }: { fotos: FotoType[] }) => (fotos.length ? <section className="strook" tabIndex={0} aria-label="Foto’s van de zaak">{fotos.map((f) => <Foto key={f.url} foto={f} sizes="(max-width: 760px) 70vw, 300px" />)}</section> : null)

/** Empty line = new paragraph, as the CMS promises. */
export const Alineas = ({ tekst }: { tekst: string }) => tekst.split(/\n\s*\n/).filter((a) => a.trim()).map((a, i) => <p key={i}>{a.trim()}</p>)

export const Sierlijn = ({ midden = false }: { midden?: boolean }) => (
  <svg className={midden ? 'sierlijn sierlijn--midden' : 'sierlijn'} viewBox="0 0 320 24" aria-hidden="true" focusable="false">
    <path d="M0 12H112M208 12H320" stroke="currentColor" />
    <g fill="none" stroke="currentColor" strokeWidth="1.15" strokeLinecap="round">
      <path d="M112 12c9 0 11-7.5 18.5-7.5 5.2 0 7.4 4.3 4.3 6.8-2.2 1.7-5.3.5-5-1.8M112 12c9 0 11 7.5 18.5 7.5 5.2 0 7.4-4.3 4.3-6.8-2.2-1.7-5.3-.5-5 1.8M208 12c-9 0-11-7.5-18.5-7.5-5.2 0-7.4 4.3-4.3 6.8 2.2 1.7 5.3.5 5-1.8M208 12c-9 0-11 7.5-18.5 7.5-5.2 0-7.4-4.3-4.3-6.8 2.2-1.7 5.3-.5 5 1.8" />
    </g>
    <path d="M160 3.5l8.5 8.5-8.5 8.5-8.5-8.5z" fill="currentColor" />
  </svg>
)

const HOEK = 'M1.5 47V15C1.5 7.5 7.5 1.5 15 1.5h32M7.5 47V19c0-6.4 5.1-11.5 11.5-11.5h28M14 30c0-9 7-16 16-16 3.6 0 6 2.4 6 5.2 0 2.8-2.2 4.6-4.6 4.6-2.2 0-3.6-1.6-3.2-3.4'
export const Hoeken = () => (
  <>
    {['lb', 'rb', 'lo', 'ro'].map((h) => (
      <svg key={h} className={`hoek hoek--${h}`} viewBox="0 0 48 48" aria-hidden="true" focusable="false"><path d={HOEK} fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" /></svg>
    ))}
  </>
)

export const Kop = ({ boven, titel, onder, midden = false, id, niveau = 2 }: { boven?: string; titel: string; onder?: ReactNode; midden?: boolean; id?: string; niveau?: 1 | 2 }) => {
  const H = niveau === 1 ? 'h1' : 'h2'
  return (
    <header className={midden ? 'kop kop--midden' : 'kop'}>
      {boven ? <p className="kop__boven">{boven}</p> : null}
      <H id={id} className="kop__titel">{titel}</H>
      <Sierlijn midden={midden} />
      {onder ? <p className="kop__onder">{onder}</p> : null}
    </header>
  )
}
export const JsonLd = ({ data }: { data: unknown }) => <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />
export const telLink = (t: string) => `tel:${t.replace(/[^\d+]/g, '').replace(/^0/, '+31')}`
export const hoofdletter = (t: string) => t.charAt(0).toUpperCase() + t.slice(1)

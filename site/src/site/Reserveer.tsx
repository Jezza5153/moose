'use client'
import type { MouseEvent, ReactNode } from 'react'

declare global {
  interface Window { boekeerlijk?: { open: () => void } }
}
const BRON = 'https://www.boekeerlijk.nl/embed.js'
let laden: Promise<void> | null = null

/** Loads BoekEerlijk's own launcher, once, the moment somebody shows interest. Until then nothing from outside is on the page. */
function laadWidget(id: string) {
  laden ??= new Promise<void>((klaar, mis) => {
    const s = document.createElement('script')
    s.src = BRON
    s.dataset.restaurantId = id
    s.dataset.accentColor = '#5a1220'
    // Our own buttons open the window; site.css hides the floating button that carries this name.
    s.dataset.buttonText = 'Reserveer bij Lazy Louis'
    s.onload = () => (window.boekeerlijk ? klaar() : mis(new Error('widget')))
    s.onerror = () => mis(new Error('widget'))
    document.body.appendChild(s)
  }).catch((e) => { laden = null; throw e })
  return laden
}

/** A normal link to /reserveren that opens the booking window on top of the page when it can. */
export function ReserveerKnop({ id, className = 'knop knop--goud', children = 'Reserveer een tafel' }: { id?: string | null; className?: string; children?: ReactNode }) {
  const warm = () => { if (id) laadWidget(id).catch(() => {}) }
  const klik = async (e: MouseEvent<HTMLAnchorElement>) => {
    if (!id || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    e.preventDefault()
    const { href } = e.currentTarget
    try {
      await Promise.race([laadWidget(id), new Promise((_, mis) => setTimeout(() => mis(new Error('te traag')), 4000))])
      window.boekeerlijk!.open()
    } catch {
      window.location.assign(href)
    }
  }
  return <a className={className} href="/reserveren" onClick={klik} onPointerEnter={warm} onTouchStart={warm} onFocus={warm}>{children}</a>
}

'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState, type ReactNode } from 'react'

export function MobielMenu({ items, children }: { items: { titel: string; pad: string }[]; children: ReactNode }) {
  const [open, zet] = useState(false)
  const pad = usePathname()
  const knop = useRef<HTMLButtonElement>(null)
  useEffect(() => zet(false), [pad])
  useEffect(() => {
    if (!open) return
    const toets = (e: KeyboardEvent) => { if (e.key === 'Escape') { zet(false); knop.current?.focus() } }
    document.addEventListener('keydown', toets)
    return () => document.removeEventListener('keydown', toets)
  }, [open])
  return (
    <>
      <nav id="hoofdmenu" className="menu" data-open={open || undefined} aria-label="Hoofdmenu">
        <ul>
          {items.map((m) => (
            <li key={m.pad}><Link href={m.pad} aria-current={pad === m.pad ? 'page' : undefined} onClick={() => zet(false)}>{m.titel}</Link></li>
          ))}
        </ul>
        {children}
      </nav>
      <button ref={knop} type="button" className="menuknop" aria-expanded={open} aria-controls="hoofdmenu" onClick={() => zet(!open)}>
        <span className="menuknop__strepen" aria-hidden="true" />Menu
      </button>
    </>
  )
}

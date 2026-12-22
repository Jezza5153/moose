import type { ReactNode } from 'react'
import { Sierlijn } from './klein'

export const Paginakop = ({ titel, boven, tekst, children }: { titel: string; boven?: string; tekst?: string; children?: ReactNode }) => (
  <header className="paginakop">
    <div className="draperie" aria-hidden="true" />
    {boven ? <p className="kop__boven">{boven}</p> : null}
    <h1>{titel}</h1>
    <Sierlijn midden />
    {tekst ? <p className="paginakop__tekst">{tekst}</p> : null}
    {children}
  </header>
)

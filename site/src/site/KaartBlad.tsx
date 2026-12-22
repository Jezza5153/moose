import { Fragment } from 'react'
import { euro } from '../lib/geld'
import type { Gerecht, KaartSectie } from '../lib/types'

const sleutel = (t: string) => t.normalize('NFD').replace(/[^a-zA-Z0-9]+/g, '-').toLowerCase().replace(/^-|-$/g, '')
export const sectieId = (t: string) => `k-${sleutel(t)}`

function Regel({ g }: { g: Gerecht }) {
  return (
    <li className="gerecht">
      <div className="gerecht__regel">
        <h4>{g.naam}{g.vega ? <abbr className="vega" title="Vegetarisch, of kan vegetarisch">*</abbr> : null}</h4>
        <span className="stippels" aria-hidden="true" />
        {typeof g.prijs === 'number' ? <span className="prijs"><span className="weg">€ </span>{euro(g.prijs)}</span> : null}
      </div>
      {g.voorTwee ? <p className="gerecht__label">voor 2 personen</p> : null}
      {g.label ? <p className="gerecht__label">{g.label}</p> : null}
      {g.omschrijving ? <p className="gerecht__tekst">{g.omschrijving}</p> : null}
      {g.extras?.length ? (
        <ul className="gerecht__extras">
          {g.extras.map((e) => <li key={e.label}><span>{e.label}</span><span className="stippels" aria-hidden="true" /><span className="prijs"><span className="weg">€ </span>{euro(e.prijs)}</span></li>)}
        </ul>
      ) : null}
    </li>
  )
}

export const KaartSecties = ({ secties }: { secties: KaartSectie[] }) => (
  <div className="blad__kolommen">
    {secties.map((s) => (
      <section key={s.titel} className="gang" id={sectieId(s.titel)} aria-labelledby={`${sectieId(s.titel)}-t`}>
        <h3 id={`${sectieId(s.titel)}-t`}>{s.titel}</h3>
        {s.intro ? <p className="gang__intro">{s.intro}</p> : null}
        <ul>{s.gerechten.map((g, i) => <Fragment key={`${g.naam}-${i}`}><Regel g={g} /></Fragment>)}</ul>
      </section>
    ))}
  </div>
)

import { haalVragen } from '../lib/inhoud'
import type { VraagPlek } from '../lib/types'
import { Kop } from './klein'

export async function VragenBlok({ op, titel = 'Vragen die we vaak krijgen' }: { op: VraagPlek; titel?: string }) {
  const vragen = await haalVragen(op)
  if (!vragen.length) return null
  return (
    <section className="vlak vragen" aria-labelledby="vragen-t">
      <Kop id="vragen-t" titel={titel} midden />
      <div className="vragen__rij">{vragen.map((v) => <div key={v.vraag}><h3>{v.vraag}</h3><p>{v.antwoord}</p></div>)}</div>
    </section>
  )
}

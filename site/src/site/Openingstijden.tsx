import { nuInAmsterdam, schrijfDatum } from '../lib/datum'
import type { Openingstijden } from '../lib/types'
import { komendeUitzonderingen, openZondagen, weekInEenZin, weekRijen } from '../lib/uren'
import { hoofdletter } from './klein'
import { NuOpen, Vandaag } from './Uren'

const kort = (d: string) => schrijfDatum(d, { weekday: 'short', day: 'numeric', month: 'long' })

export function OpeningstijdenBord({ uren, kop: H = 'h3' }: { uren: Openingstijden; kop?: 'h2' | 'h3' }) {
  const vandaag = nuInAmsterdam().datum
  const afwijkend = komendeUitzonderingen(uren, vandaag, 30)
  const zondagen = uren.zondagenBeperkt ? openZondagen(uren, vandaag, 3) : []
  return (
    <div className="bord" id="openingstijden">
      <i className="schroef" /><i className="schroef" /><i className="schroef" /><i className="schroef" />
      <H>Openingstijden</H>
      <NuOpen uren={uren} rust={hoofdletter(weekInEenZin(uren))} className="bord__nu" />
      <table>
        <caption className="weg">Openingstijden per dag</caption>
        <tbody>
          {weekRijen(uren).map((r) => (
            <tr key={r.dag} data-dicht={r.gesloten || undefined}>
              <th scope="row">{hoofdletter(r.dag)} <Vandaag dag={r.dag} /></th>
              <td>{r.uren}{r.beperkt ? <small>eerste en laatste van de maand</small> : null}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {afwijkend.length ? (
        <div className="bord__extra">
          <p className="bord__letop">Let op, andere tijden</p>
          <ul>{afwijkend.map((d) => <li key={d.datum}><span>{hoofdletter(kort(d.datum))}</span><span>{d.uren.toLowerCase()}</span></li>)}</ul>
        </div>
      ) : null}
      {zondagen.length ? <p className="bord__zondag"><strong>Open op zondag</strong> {zondagen.map((z) => schrijfDatum(z, { day: 'numeric', month: 'long' })).join(', ')}</p> : null}
      {uren.toelichting ? <p className="bord__zondag">{uren.toelichting}</p> : null}
    </div>
  )
}

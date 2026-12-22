'use client'
import { useRowLabel } from '@payloadcms/ui'
import { euro } from '../../lib/geld'

type Rij = Record<string, unknown>
const datum = (v: unknown) => (v ? new Intl.DateTimeFormat('nl-NL', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Amsterdam' }).format(new Date(String(v))) : '')
const Label = ({ links, rechts, dof }: { links: string; rechts?: string; dof?: boolean }) => (
  <span className="ll-rij" data-dof={dof || undefined}>
    <span>{links}</span>
    {rechts ? <span className="ll-rij__rechts">{rechts}</span> : null}
  </span>
)

export function GerechtLabel() {
  const { data, rowNumber } = useRowLabel<Rij>()
  const tekens = [data.favoriet && 'favoriet', data.vega && 'vega', data.voorTwee && 'voor 2', data.verborgen && 'staat uit'].filter(Boolean).join(', ')
  return <Label dof={Boolean(data.verborgen)} links={`${data.naam || `Nieuw gerecht ${(rowNumber ?? 0) + 1}`}${tekens ? ` (${tekens})` : ''}`} rechts={typeof data.prijs === 'number' ? `€ ${euro(data.prijs)}` : 'geen prijs'} />
}
export function SectieLabel() {
  const { data, rowNumber } = useRowLabel<Rij>()
  const n = Array.isArray(data.gerechten) ? data.gerechten.length : Number(data.gerechten) || 0
  return <Label links={String(data.titel || `Nieuwe rubriek ${(rowNumber ?? 0) + 1}`)} rechts={n ? `${n} gerechten` : undefined} />
}
export function TitelLabel() {
  const { data } = useRowLabel<Rij>()
  return <Label links={String(data.titel || 'Nieuw')} />
}
export function JaarLabel() {
  const { data } = useRowLabel<Rij>()
  return <Label links={[data.jaar, data.titel].filter(Boolean).join(': ') || 'Nieuw jaartal'} />
}
export function VraagLabel() {
  const { data } = useRowLabel<Rij>()
  return <Label links={String(data.vraag || 'Nieuwe vraag')} rechts={data.antwoord ? undefined : 'nog geen antwoord'} />
}
export function DagLabel() {
  const { data } = useRowLabel<Rij>()
  const dag = String(data.dag ?? '')
  return <Label links={dag.charAt(0).toUpperCase() + dag.slice(1)} rechts={data.open ? `${data.van ?? '?'} tot ${data.tot ?? '?'}` : 'Gesloten'} dof={!data.open} />
}
export function UitzonderingLabel() {
  const { data } = useRowLabel<Rij>()
  const van = datum(data.van), tot = datum(data.tot)
  return <Label links={van ? (van === tot || !tot ? van : `${van} t/m ${tot}`) : 'Nieuwe periode'} rechts={`${data.open ? `open ${data.opent ?? '?'} tot ${data.sluit ?? '?'}` : 'gesloten'}${data.reden ? `, ${data.reden}` : ''}`} />
}

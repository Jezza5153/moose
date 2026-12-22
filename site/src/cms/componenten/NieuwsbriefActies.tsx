'use client'
import { Button, toast, useDocumentInfo, useFormModified } from '@payloadcms/ui'
import { useRouter } from 'next/navigation'
import { useCallback, useEffect, useState } from 'react'

type Stand = { lezers: number; mailKlaar: boolean; status: 'concept' | 'bezig' | 'verzonden' }

export function NieuwsbriefActies() {
  const { id } = useDocumentInfo()
  const gewijzigd = useFormModified()
  const router = useRouter()
  const [stand, zetStand] = useState<Stand | null>(null)
  const [bezig, zetBezig] = useState<'test' | 'verstuur' | null>(null)
  const [zeker, zetZeker] = useState(false)

  const ververs = useCallback(async () => {
    if (!id) return
    const res = await fetch(`/api/nieuwsbrieven/${id}/stand`, { credentials: 'include' })
    if (res.ok) zetStand(await res.json())
  }, [id])
  useEffect(() => void ververs(), [ververs])

  if (!id) return <p className="ll-brief__uitleg">Schrijf de brief en sla hem op. Daarna kun je hem bekijken, testen en versturen.</p>
  if (!stand) return <p className="ll-brief__uitleg">Even kijken hoeveel lezers er zijn…</p>
  if (stand.status === 'verzonden')
    return (
      <div className="ll-brief">
        <p className="ll-brief__uitleg">Deze brief is verstuurd. Wil je er zo een opnieuw maken? Kies rechtsboven bij de drie puntjes voor dupliceren.</p>
        <Button buttonStyle="secondary" el="anchor" url={`/api/nieuwsbrieven/${id}/voorbeeld`} newTab>Bekijk de brief</Button>
      </div>
    )

  const doe = async (wat: 'test' | 'verstuur') => {
    zetBezig(wat)
    try {
      const res = await fetch(`/api/nieuwsbrieven/${id}/${wat}`, { method: 'POST', credentials: 'include', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ lezers: stand.lezers }) })
      const a = (await res.json().catch(() => ({}))) as { ok?: boolean; reden?: string; naar?: string; verzonden?: number; mislukt?: number }
      if (!res.ok || !a.ok) toast.error(a.reden ?? 'Dat lukte niet. Probeer het zo nog eens.')
      else if (wat === 'test') toast.success(`Testmail verstuurd naar ${a.naar}.`)
      else toast.success(`Verstuurd naar ${a.verzonden} lezers${a.mislukt ? `, ${a.mislukt} adressen lukten niet` : ''}.`)
    } catch {
      toast.error('Geen verbinding. Kijk eerst of de brief al verstuurd is voordat je opnieuw klikt.')
    } finally {
      zetBezig(null)
      zetZeker(false)
      await ververs()
      router.refresh()
    }
  }
  const mensen = `${stand.lezers} ${stand.lezers === 1 ? 'lezer' : 'lezers'}`
  const uit = gewijzigd || bezig !== null
  return (
    <div className="ll-brief">
      {gewijzigd ? <p className="ll-brief__uitleg">Je hebt iets veranderd. Sla eerst op, dan kun je verder.</p> : null}
      {!stand.mailKlaar ? <p className="ll-brief__uitleg">De mailserver is nog niet aangesloten. Schrijven en bekijken kan al, versturen nog niet.</p> : null}
      <div className="ll-brief__knoppen">
        <Button buttonStyle="secondary" el="anchor" url={`/api/nieuwsbrieven/${id}/voorbeeld`} newTab disabled={gewijzigd}>1. Bekijk voorbeeld</Button>
        <Button buttonStyle="secondary" disabled={uit || !stand.mailKlaar} onClick={() => void doe('test')}>{bezig === 'test' ? 'Bezig…' : '2. Stuur eerst naar mij'}</Button>
        {!zeker ? (
          <Button disabled={uit || !stand.mailKlaar || !stand.lezers} onClick={() => zetZeker(true)}>{stand.status === 'bezig' ? 'Afmaken' : `3. Verstuur naar ${mensen}`}</Button>
        ) : null}
      </div>
      {zeker ? (
        <div className="ll-brief__zeker" role="alertdialog" aria-label="Weet je het zeker?">
          <p><strong>Weet je het zeker?</strong> De brief gaat nu naar {mensen}. Dat kun je niet terugdraaien.</p>
          <Button disabled={uit} onClick={() => void doe('verstuur')}>{bezig === 'verstuur' ? 'Wordt verstuurd…' : 'Ja, verstuur'}</Button>
          <Button buttonStyle="secondary" disabled={bezig !== null} onClick={() => zetZeker(false)}>Nog even niet</Button>
        </div>
      ) : null}
    </div>
  )
}

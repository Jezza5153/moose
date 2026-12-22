'use client'
import { useState, type FormEvent } from 'react'

const TEKST = {
  verstuurd: 'Bijna klaar. Klik op de link in de mail die we u net hebben gestuurd.',
  ongeldig: 'Dit e-mailadres klopt niet helemaal. Kijkt u het nog even na?',
  druk: 'Het is even druk met aanmeldingen. Probeer het over een uurtje nog eens.',
  storing: 'Aanmelden lukt nu even niet. Probeer het later nog eens, of vraag ernaar aan de bar.',
} as const
type Uitkomst = keyof typeof TEKST

/** Works without JavaScript too: the form then simply posts and comes back with the same message. */
export function NieuwsbriefFormulier({ bron, begin }: { bron: string; begin?: string }) {
  const [uitkomst, zet] = useState<Uitkomst | null>(begin && begin in TEKST ? (begin as Uitkomst) : null)
  const [bezig, zetBezig] = useState(false)
  const stuur = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const f = e.currentTarget
    zetBezig(true)
    try {
      const res = await fetch('/nieuwsbrief/aanmelden', { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(f) })
      const { uitkomst: u } = (await res.json()) as { uitkomst: Uitkomst }
      zet(u in TEKST ? u : 'storing')
      if (u === 'verstuurd') f.reset()
    } catch {
      zet('storing')
    } finally {
      zetBezig(false)
    }
  }
  return (
    <form className="brief" action="/nieuwsbrief/aanmelden" method="post" onSubmit={stuur} noValidate={false}>
      <input type="hidden" name="bron" value={bron} />
      <div className="brief__velden">
        <label>Voornaam <span>(mag leeg)</span><input name="voornaam" autoComplete="given-name" maxLength={60} /></label>
        <label>E-mailadres<input name="email" type="email" required autoComplete="email" inputMode="email" maxLength={200} /></label>
        {/* People never see this field; robots fill it in. */}
        <label className="brief__pot" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
        <button className="knop knop--goud" disabled={bezig}>{bezig ? 'Moment…' : 'Schrijf mij in'}</button>
      </div>
      <p className="brief__klein">Ongeveer één mail per maand. Uitschrijven kan altijd, met één klik. Zo gaan we om met <a href="/privacy">uw gegevens</a>.</p>
      <p className="brief__melding" role="status" data-soort={uitkomst ?? undefined}>{uitkomst ? TEKST[uitkomst] : ''}</p>
    </form>
  )
}

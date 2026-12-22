import type { AdminViewServerProps } from 'payload'
import { nuInAmsterdam } from '../../lib/datum'
import { haalOpeningstijden } from '../../lib/inhoud'
import { komendeUitzonderingen, status } from '../../lib/uren'

type Tegel = { titel: string; tekst: string; href: string; groot?: boolean }

export async function Welkom({ user, payload }: { user?: { naam?: string; rol?: string }; payload: AdminViewServerProps['initPageResult']['req']['payload'] }) {
  const eigenaar = user?.rol !== 'medewerker'
  const uren = await haalOpeningstijden()
  const nu = nuInAmsterdam()
  const afwijkend = komendeUitzonderingen(uren, nu.datum, 60)
  const lezers = eigenaar ? (await payload.count({ collection: 'abonnees', where: { status: { equals: 'actief' } } })).totalDocs : 0
  const tegels: Tegel[] = [
    { titel: 'Prijzen aanpassen', tekst: 'Alle prijzen onder elkaar, in één keer opslaan.', href: '/admin/prijzen', groot: true },
    { titel: 'Lunchkaart', tekst: 'Gerechten erbij, eraf of anders.', href: '/admin/globals/kaart-lunch' },
    { titel: 'Dinerkaart', tekst: 'Ook het seizoensmenu.', href: '/admin/globals/kaart-diner' },
    { titel: 'Drankenkaart', tekst: 'Bier, wijn, koffie en fris.', href: '/admin/globals/kaart-dranken' },
    { titel: 'Vakantie of feestdag', tekst: afwijkend.length ? `Er staan ${afwijkend.length} afwijkende dagen klaar.` : 'Nu geen afwijkende dagen ingesteld.', href: '/admin/globals/openingstijden' },
    { titel: 'Avond aankondigen', tekst: 'Hollandse avond, pubquiz, wildavond.', href: '/admin/collections/agenda/create' },
    { titel: 'Nieuws plaatsen', tekst: 'Een kort bericht, met of zonder foto.', href: '/admin/collections/nieuws/create' },
    { titel: 'Foto’s', tekst: 'Uploaden en vervangen.', href: '/admin/collections/fotos' },
    ...(eigenaar ? [{ titel: 'Nieuwsbrief maken', tekst: `${lezers} ${lezers === 1 ? 'lezer heeft' : 'lezers hebben'} zich aangemeld.`, href: '/admin/collections/nieuwsbrieven/create' }] : []),
  ]
  return (
    <section className="ll-welkom">
      <h1>Hoi {user?.naam?.split(' ')[0] ?? ''}, wat wil je doen?</h1>
      <p>Op de site staat nu: “{status(uren, nu).tekst}”.</p>
      <div className="ll-tegels">
        {tegels.map((t) => (
          <a key={t.href} href={t.href} data-groot={t.groot || undefined}>
            <strong>{t.titel}</strong>
            <span>{t.tekst}</span>
          </a>
        ))}
      </div>
      <p className="ll-welkom__hulp">Kom je er niet uit, of is iets te veel gedoe? Stuur Jeremy een appje, dan doet hij het.</p>
    </section>
  )
}

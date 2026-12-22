import type { Metadata } from 'next'
import Link from 'next/link'
import { Paginakop } from './Paginakop'

export const verborgen: Metadata = { robots: { index: false, follow: false }, referrer: 'no-referrer' }

type Teksten = { titel: string; vraag: string; knop: string; gelukt: string; mislukt: string }
/** Mail scanners open every link by themselves, so opening the page changes nothing. Only the button does. */
export function MailActie({ t, token, stand, naar }: { t: Teksten; token?: string; stand?: string; naar: string }) {
  return (
    <>
      <Paginakop titel={t.titel} boven="Nieuwsbrief" />
      <section className="vlak"><div className="briefvak briefvak--midden">
        {stand === 'gelukt' ? <p role="status">{t.gelukt}</p> : stand === 'mislukt' || !token ? <p role="alert">{t.mislukt}</p> : (
          <form method="post" action={naar}><p>{t.vraag}</p><input type="hidden" name="t" value={token} /><button className="knop knop--goud">{t.knop}</button></form>
        )}
        <p><Link href="/">Naar de startpagina</Link></p>
      </div></section>
    </>
  )
}

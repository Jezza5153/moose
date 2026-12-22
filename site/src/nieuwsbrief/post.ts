/** Talks to Resend, the same mail service BoekEerlijk uses. Without a key nothing is sent, and callers hear that. */
export type Mail = { aan: string; onderwerp: string; html: string; tekst: string; koppen?: Record<string, string> }
export class PostFout extends Error {
  constructor(bericht: string, readonly tijdelijk: boolean) { super(bericht) }
}

const basis = () => (process.env.RESEND_API_URL || 'https://api.resend.com').replace(/\/$/, '')
export const afzender = () => process.env.NIEUWSBRIEF_VAN || ''
export const postKlaar = () => Boolean(process.env.RESEND_API_KEY && afzender())

const vorm = (m: Mail) => ({
  from: afzender(), to: [m.aan], subject: m.onderwerp, html: m.html, text: m.tekst, headers: m.koppen,
  reply_to: process.env.NIEUWSBRIEF_ANTWOORD || undefined,
})

async function roep(pad: string, inhoud: unknown, sleutel: string, extra: Record<string, string> = {}) {
  if (!postKlaar()) throw new PostFout('De mailserver is nog niet ingesteld (RESEND_API_KEY en NIEUWSBRIEF_VAN).', false)
  let laatste: PostFout | null = null
  for (let poging = 0; poging < 4; poging++) {
    if (poging) await new Promise((r) => setTimeout(r, 700 * 2 ** poging))
    try {
      const res = await fetch(basis() + pad, {
        method: 'POST',
        headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json', 'Idempotency-Key': sleutel, ...extra },
        body: JSON.stringify(inhoud),
        signal: AbortSignal.timeout(20_000),
      })
      const antwoord = (await res.json().catch(() => ({}))) as Record<string, unknown>
      if (res.ok) return antwoord
      const tijdelijk = res.status === 429 || res.status >= 500
      laatste = new PostFout(`Resend gaf ${res.status}: ${String(antwoord.message ?? 'onbekende fout').slice(0, 200)}`, tijdelijk)
      if (!tijdelijk) throw laatste
    } catch (err) {
      if (err instanceof PostFout && !err.tijdelijk) throw err
      laatste = err instanceof PostFout ? err : new PostFout(`Resend was niet bereikbaar: ${(err as Error).message}`, true)
    }
  }
  throw laatste!
}

export const stuurEen = (mail: Mail, sleutel: string) => roep('/emails', vorm(mail), sleutel)

/** Up to 100 mails in one call. Returns the indexes Resend refused (a mistyped address must not stop the rest). */
export async function stuurStapel(mails: Mail[], sleutel: string): Promise<{ index: number; fout: string }[]> {
  const antwoord = await roep('/emails/batch', mails.map(vorm), sleutel, { 'x-batch-validation': 'permissive' })
  const fouten = Array.isArray(antwoord.errors) ? (antwoord.errors as { index: number; message?: string }[]) : []
  return fouten.map((f) => ({ index: f.index, fout: String(f.message ?? 'geweigerd').slice(0, 200) }))
}

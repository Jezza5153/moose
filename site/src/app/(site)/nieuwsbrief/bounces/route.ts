import { createHmac, timingSafeEqual } from 'node:crypto'
import { markeerOnbereikbaar } from '../../../../nieuwsbrief/aanmelden'
import { cms, heeftDatabase } from '../../../../nieuwsbrief/deur'

const VIJF_MINUTEN = 5 * 60
/** Resend signs its messages (Svix scheme). No valid signature, no action. */
function echt(req: Request, body: string): boolean {
  const geheim = process.env.RESEND_WEBHOOK_SECRET
  const id = req.headers.get('svix-id'), ts = req.headers.get('svix-timestamp'), sig = req.headers.get('svix-signature')
  if (!geheim || !id || !ts || !sig || !/^\d+$/.test(ts) || Math.abs(Date.now() / 1000 - Number(ts)) > VIJF_MINUTEN) return false
  const goed = createHmac('sha256', Buffer.from(geheim.replace(/^whsec_/, ''), 'base64')).update(`${id}.${ts}.${body}`).digest()
  return sig.split(' ').some((s) => {
    const [versie, waarde] = s.split(',')
    const kandidaat = Buffer.from(waarde ?? '', 'base64')
    return versie === 'v1' && kandidaat.length === goed.length && timingSafeEqual(kandidaat, goed)
  })
}

export async function POST(req: Request) {
  const body = await req.text()
  if (!echt(req, body)) return new Response('Ongeldige handtekening', { status: 401 })
  if (!heeftDatabase()) return new Response('Geen database', { status: 503 })
  const m = JSON.parse(body) as { type?: string; data?: { to?: string[]; bounce?: { type?: string } } }
  const klacht = m.type === 'email.complained'
  const dood = m.type === 'email.bounced' && m.data?.bounce?.type !== 'Transient'
  if (klacht || dood) for (const adres of m.data?.to ?? []) await markeerOnbereikbaar(await cms(), adres, klacht)
  return Response.json({ ok: true })
}

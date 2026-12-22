import type { Endpoint, PayloadRequest } from 'payload'
import { isEigenaar } from '../cms/toegang'
import { PostFout, postKlaar, stuurEen } from './post'
import { mailVoor, maakInhoud, telActief, verstuur } from './versturen'

const nee = (reden: string, status: number) => Response.json({ ok: false, reden }, { status })
const id = (req: PayloadRequest) => {
  const n = Number(req.routeParams?.id)
  return Number.isInteger(n) && n > 0 ? n : null
}
const deur = (doe: (req: PayloadRequest, id: number) => Promise<Response>) => async (req: PayloadRequest) => {
  if (!isEigenaar(req)) return nee('Alleen de eigenaar kan dit.', 403)
  const n = id(req)
  if (!n) return nee('Sla de nieuwsbrief eerst op.', 400)
  try {
    return await doe(req, n)
  } catch (err) {
    if ((err as { status?: number }).status === 404) return nee('Deze nieuwsbrief bestaat niet.', 404)
    req.payload.logger.error({ err, msg: 'Nieuwsbrief' })
    return nee(err instanceof PostFout ? err.message : 'Er ging iets mis. Probeer het zo nog eens.', 500)
  }
}

/** Buttons above a letter: preview, send me a test, send to everybody. */
export const eindpunten: Endpoint[] = [
  {
    path: '/:id/voorbeeld', method: 'get',
    handler: deur(async (req, n) => {
      const { brief, i } = await maakInhoud(req.payload, n)
      return new Response(mailVoor(brief, i, { id: 0, email: 'voorbeeld' }).html, {
        headers: { 'Content-Type': 'text/html; charset=utf-8', 'Content-Security-Policy': "default-src 'none'; img-src *; style-src 'unsafe-inline'", 'Cache-Control': 'no-store' },
      })
    }),
  },
  { path: '/:id/stand', method: 'get', handler: deur(async (req, n) => Response.json({ ok: true, lezers: await telActief(req.payload), mailKlaar: postKlaar(), status: (await maakInhoud(req.payload, n)).status })) },
  {
    path: '/:id/test', method: 'post',
    handler: deur(async (req, n) => {
      const { brief, i } = await maakInhoud(req.payload, n)
      const naar = req.user!.email as string
      const mail = mailVoor({ ...brief, onderwerp: `[Test] ${brief.onderwerp}` }, i, { id: 0, email: naar })
      await stuurEen({ ...mail, koppen: undefined }, `test-${n}-${Date.now()}`)
      return Response.json({ ok: true, naar })
    }),
  },
  {
    path: '/:id/verstuur', method: 'post',
    handler: deur(async (req, n) => {
      if (!postKlaar()) return nee('De mailserver is nog niet ingesteld. Jeremy regelt dat.', 503)
      const lezers = await telActief(req.payload)
      const body = (await req.json?.().catch(() => null)) as { lezers?: number } | null
      // The number on the button must be the number that gets the mail.
      if (body?.lezers !== lezers) return nee(`Er zijn inmiddels ${lezers} lezers. Controleer het aantal en klik nog een keer.`, 409)
      if (!lezers) return nee('Er zijn nog geen lezers die hun aanmelding hebben bevestigd.', 409)
      const r = await verstuur(req.payload, n)
      return Response.json(r, { status: r.ok ? 200 : 409 })
    }),
  },
]

import { schrijfUit } from '../../../../../nieuwsbrief/aanmelden'
import { cms, heeftDatabase, terug } from '../../../../../nieuwsbrief/deur'

/** The unsubscribe button inside Gmail and Outlook posts here (RFC 8058). A person who opens the link gets the normal page. */
export async function POST(req: Request) {
  const gelukt = heeftDatabase() && (await schrijfUit(await cms(), new URL(req.url).searchParams.get('t')))
  return new Response(gelukt ? 'Uitgeschreven' : 'Ongeldige link', { status: gelukt ? 200 : 400 })
}
export const GET = (req: Request) => terug(req, `/nieuwsbrief/uitschrijven?t=${encodeURIComponent(new URL(req.url).searchParams.get('t') ?? '')}`)

import { aanmelden, type Uitkomst } from '../../../../nieuwsbrief/aanmelden'
import { cms, heeftDatabase, terug } from '../../../../nieuwsbrief/deur'

export async function POST(req: Request) {
  const f = await req.formData().catch(() => null)
  let uitkomst: Uitkomst = 'ongeldig'
  if (f) {
    // Filled in by a robot: say thanks and do nothing.
    if (f.get('website')) uitkomst = 'verstuurd'
    else if (!heeftDatabase()) uitkomst = 'storing'
    else uitkomst = await aanmelden(await cms(), { email: f.get('email'), voornaam: f.get('voornaam'), bron: String(f.get('bron') ?? 'site').replace(/[^a-z-]/g, '').slice(0, 40) || 'site' })
  }
  if (req.headers.get('accept')?.includes('application/json')) return Response.json({ uitkomst })
  return terug(req, `/nieuwsbrief?stand=${uitkomst}`)
}

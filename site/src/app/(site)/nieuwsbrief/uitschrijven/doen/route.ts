import { schrijfUit } from '../../../../../nieuwsbrief/aanmelden'
import { cms, heeftDatabase, terug, veld } from '../../../../../nieuwsbrief/deur'

export async function POST(req: Request) {
  const gelukt = heeftDatabase() && (await schrijfUit(await cms(), await veld(req, 't')))
  return terug(req, `/nieuwsbrief/uitschrijven?stand=${gelukt ? 'gelukt' : 'mislukt'}`)
}

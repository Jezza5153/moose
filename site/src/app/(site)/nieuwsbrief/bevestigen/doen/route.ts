import { bevestig } from '../../../../../nieuwsbrief/aanmelden'
import { cms, heeftDatabase, terug, veld } from '../../../../../nieuwsbrief/deur'

export async function POST(req: Request) {
  const gelukt = heeftDatabase() && (await bevestig(await cms(), await veld(req, 't')))
  return terug(req, `/nieuwsbrief/bevestigen?stand=${gelukt ? 'gelukt' : 'mislukt'}`)
}

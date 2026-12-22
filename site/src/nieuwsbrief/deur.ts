import { getPayload } from 'payload'
import config from '@payload-config'
import { heeftDatabase } from '../lib/inhoud'

export const cms = () => getPayload({ config })
export { heeftDatabase }

/** After a form post: back to a page, never a second submit when somebody refreshes. */
export const terug = (req: Request, pad: string) => new Response(null, { status: 303, headers: { Location: new URL(pad, req.url).pathname + new URL(pad, req.url).search } })
export const veld = async (req: Request, naam: string): Promise<string | undefined> => {
  const f = await req.formData().catch(() => null)
  const v = f?.get(naam)
  return typeof v === 'string' ? v : undefined
}

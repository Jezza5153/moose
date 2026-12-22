import config from '@payload-config'
import { draftMode, headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { getPayload } from 'payload'
import { heeftDatabase } from '../../../lib/inhoud'

/** Opens a page with unpublished changes. Only for people who are logged in to the CMS. */
export async function GET(req: Request) {
  if (!heeftDatabase()) return new Response('Er is geen CMS aangesloten.', { status: 404 })
  const { user } = await (await getPayload({ config })).auth({ headers: await headers() })
  if (!user) return new Response('Log eerst in.', { status: 403 })
  const pad = new URL(req.url).searchParams.get('pad') ?? '/'
  ;(await draftMode()).enable()
  redirect(/^\/(?![/\\])[\w\-/]*$/.test(pad) ? pad : '/')
}

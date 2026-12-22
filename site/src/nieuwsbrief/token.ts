import { createHmac, timingSafeEqual } from 'node:crypto'

/**
 * The links in our mails carry a signed token instead of an id anyone could guess.
 * "bevestig" expires after 14 days; "uitschrijven" never does, because that link must always work.
 */
export type Doel = 'bevestig' | 'uitschrijven'
const GELDIG_MS = 14 * 24 * 60 * 60 * 1000

const teken = (inhoud: string, geheim: string) => createHmac('sha256', `nieuwsbrief:${geheim}`).update(inhoud).digest('base64url')
const geheimUit = () => {
  const g = process.env.PAYLOAD_SECRET
  if (!g) throw new Error('PAYLOAD_SECRET ontbreekt')
  return g
}

export function maakToken(doel: Doel, abonneeId: number | string, nu = Date.now(), geheim = geheimUit()): string {
  const inhoud = `${doel}.${abonneeId}.${doel === 'bevestig' ? (nu + GELDIG_MS).toString(36) : '0'}`
  return `${Buffer.from(inhoud).toString('base64url')}.${teken(inhoud, geheim)}`
}

export function leesToken(doel: Doel, token: unknown, nu = Date.now(), geheim = geheimUit()): number | null {
  if (typeof token !== 'string' || token.length > 300) return null
  const [a, b, rest] = token.split('.')
  if (!a || !b || rest !== undefined) return null
  const inhoud = Buffer.from(a, 'base64url').toString('utf8')
  const goed = Buffer.from(teken(inhoud, geheim))
  const gekregen = Buffer.from(b)
  if (goed.length !== gekregen.length || !timingSafeEqual(goed, gekregen)) return null
  const [d, id, tot] = inhoud.split('.')
  if (d !== doel || !/^\d+$/.test(id)) return null
  if (tot !== '0' && parseInt(tot, 36) < nu) return null
  return Number(id)
}

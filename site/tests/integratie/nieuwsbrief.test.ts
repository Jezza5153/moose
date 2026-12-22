/** Runs against a throwaway local database and a fake mail server. Needs: TEST_DATABASE_URL (localhost only). */
import assert from 'node:assert/strict'
import { createServer } from 'node:http'
import { after, before, test } from 'node:test'
import type { Payload } from 'payload'

const DB = process.env.TEST_DATABASE_URL ?? ''
if (!/@(localhost|127\.0\.0\.1):/.test(DB)) throw new Error('TEST_DATABASE_URL moet een lokale database zijn')
Object.assign(process.env, { DATABASE_URL: DB, PAYLOAD_SECRET: 'test-geheim-van-meer-dan-32-tekens-lang', SITE_URL: 'https://site.test', RESEND_API_KEY: 're_test', NIEUWSBRIEF_VAN: 'Lazy Louis <brief@site.test>' })

type Post = { pad: string; sleutel: string; mails: { to: string[]; subject: string; html: string; text: string; headers?: Record<string, string> }[] }
const post: Post[] = []
let storing: null | ((p: Post) => { status: number; body: unknown } | null) = null
const gezien = new Map<string, unknown>() // like Resend: the same key is delivered once
const server = createServer((req, res) => {
  let b = ''
  req.on('data', (d) => (b += d)).on('end', () => {
    const inhoud = JSON.parse(b)
    const p: Post = { pad: req.url!, sleutel: String(req.headers['idempotency-key']), mails: Array.isArray(inhoud) ? inhoud : [inhoud] }
    const fout = storing?.(p)
    const stuur = (s: number, o: unknown) => { res.writeHead(s, { 'Content-Type': 'application/json' }); res.end(JSON.stringify(o)) }
    if (fout) return stuur(fout.status, fout.body)
    if (gezien.has(p.sleutel)) return stuur(200, gezien.get(p.sleutel))
    post.push(p)
    const antwoord = { data: p.mails.map((_, n) => ({ id: `m${n}` })) }
    gezien.set(p.sleutel, antwoord)
    stuur(200, antwoord)
  })
})

let payload: Payload
let m: typeof import('../../src/nieuwsbrief/aanmelden'), v: typeof import('../../src/nieuwsbrief/versturen'), t: typeof import('../../src/nieuwsbrief/token')
const brief = (extra = {}) => ({ onderwerp: 'Nieuwe kaart', voorregel: 'Kom proeven', knopTekst: 'Reserveer', knopLink: '/reserveren', toonAgenda: false, ...extra })
const lezers = async (n: number, van = 0) => {
  for (let i = van; i < van + n; i++) await payload.create({ collection: 'abonnees', data: { email: `lezer${i}@site.test`, status: 'actief' }, context: { stil: true } })
}
const leeg = async () => {
  for (const collection of ['verzendingen', 'nieuwsbrieven', 'abonnees'] as const) await payload.delete({ collection, where: { id: { exists: true } }, context: { versturen: true } }).catch(() => {})
  const { sql } = await import('@payloadcms/db-postgres')
  await (payload.db as unknown as { drizzle: { execute: (q: unknown) => Promise<unknown> } }).drizzle.execute(sql`TRUNCATE verzendingen, nieuwsbrieven, abonnees RESTART IDENTITY CASCADE`)
  post.length = 0; storing = null; gezien.clear()
}

before(async () => {
  await new Promise<void>((r) => server.listen(0, r))
  process.env.RESEND_API_URL = `http://localhost:${(server.address() as { port: number }).port}`
  const [{ getPayload }, { default: config }] = await Promise.all([import('payload'), import('@payload-config')])
  payload = await getPayload({ config })
  await payload.db.migrate()
  ;[m, v, t] = await Promise.all([import('../../src/nieuwsbrief/aanmelden'), import('../../src/nieuwsbrief/versturen'), import('../../src/nieuwsbrief/token')])
  const { instellingen, openingstijden, rijk } = await import('../../src/content/standaard')
  const { updatedAt } = (await payload.findGlobal({ slug: 'instellingen' })) as { updatedAt?: string }
  if (!updatedAt) {
    await payload.updateGlobal({ slug: 'instellingen', data: instellingen as never, context: { zaaien: true } })
    await payload.updateGlobal({ slug: 'openingstijden', data: { ...openingstijden, uitzonderingen: [] } as never, context: { zaaien: true } })
  }
  Object.assign(inhoud, rijk('Beste gast,', '## Er is weer nieuws', '- Punt <een>', '- Punt twee'))
})
const inhoud: Record<string, unknown> = {}
after(async () => { server.close(); await payload.destroy() })

const haal = async (email: string) => (await payload.find({ collection: 'abonnees', where: { email: { equals: email } } })).docs[0]
const tokenUit = (tekst: string) => tekst.match(/\?t=([\w.-]+)/)![1]

test('aanmelden: pas na de klik in de mail sta je op de lijst', async () => {
  await leeg()
  assert.equal(await m.aanmelden(payload, { email: ' Gast@Site.TEST ', voornaam: '<b>Jan', bron: 'site' }), 'verstuurd')
  assert.equal((await haal('gast@site.test'))?.status, 'wacht')
  assert.equal((await haal('gast@site.test'))?.voornaam, 'bJan')
  assert.equal(post.length, 1)
  assert.deepEqual(post[0].mails[0].to, ['gast@site.test'])
  // again within ten minutes: same friendly answer, no second mail
  assert.equal(await m.aanmelden(payload, { email: 'gast@site.test', bron: 'site' }), 'verstuurd')
  assert.equal(post.length, 1)
  assert.equal(await m.bevestig(payload, 'onzin'), false)
  assert.equal((await haal('gast@site.test'))?.status, 'wacht')
  const token = tokenUit(post[0].mails[0].text)
  assert.equal(await m.bevestig(payload, token), true)
  const na = await haal('gast@site.test')
  assert.equal(na?.status, 'actief')
  assert.ok(na?.bevestigdOp && na.toestemming)
  // a confirmation link cannot unsubscribe, and the other way round
  assert.equal(await m.schrijfUit(payload, token), false)
  assert.equal(await m.schrijfUit(payload, t.maakToken('uitschrijven', na!.id)), true)
  assert.equal((await haal('gast@site.test'))?.status, 'uitgeschreven')
  assert.equal(await m.bevestig(payload, token), false, 'een oude bevestigingslink schrijft niemand opnieuw in')
})

test('aanmelden: foute adressen en misbruik', async () => {
  await leeg()
  for (const email of ['', 'geen', 'a@b', 'a b@c.nl', 'a@b.nl, c@d.nl', 'x@y.nl\nBcc: z@z.nl', null, {}, `${'a'.repeat(200)}@b.nl`]) assert.equal(await m.aanmelden(payload, { email, bron: 'site' }), 'ongeldig', String(email))
  for (let i = 0; i < 60; i++) await payload.create({ collection: 'abonnees', data: { email: `robot${i}@site.test`, status: 'wacht', laatsteBevestigingsmail: new Date().toISOString() }, context: { stil: true } })
  assert.equal(await m.aanmelden(payload, { email: 'echt@site.test', bron: 'site' }), 'druk')
  assert.equal(post.length, 0)
})

test('tokens: verlopen, geknoeid of voor een ander doel', () => {
  const nu = Date.now()
  const b = t.maakToken('bevestig', 5, nu)
  assert.equal(t.leesToken('bevestig', b, nu), 5)
  assert.equal(t.leesToken('bevestig', b, nu + 15 * 864e5), null)
  assert.equal(t.leesToken('uitschrijven', b, nu), null)
  assert.equal(t.leesToken('uitschrijven', t.maakToken('uitschrijven', 7), nu + 3650 * 864e5), 7)
  const [a, h] = b.split('.')
  assert.equal(t.leesToken('bevestig', `${Buffer.from(Buffer.from(a, 'base64url').toString().replace('.5.', '.6.')).toString('base64url')}.${h}`, nu), null)
  assert.equal(t.leesToken('bevestig', t.maakToken('bevestig', 5, nu, 'ander geheim'), nu), null)
})

test('versturen: iedereen precies één keer, ook bij dubbelklikken', async () => {
  await leeg(); await lezers(230)
  await payload.create({ collection: 'abonnees', data: { email: 'wacht@site.test', status: 'wacht' }, context: { stil: true } })
  await payload.create({ collection: 'abonnees', data: { email: 'weg@site.test', status: 'uitgeschreven' }, context: { stil: true } })
  const doc = await payload.create({ collection: 'nieuwsbrieven', data: { ...brief(), inhoud } as never })
  const uitslag = await Promise.all([v.verstuur(payload, doc.id, 0), v.verstuur(payload, doc.id, 0), v.verstuur(payload, doc.id, 0)])
  assert.equal(uitslag.filter((u) => u.ok).length, 1)
  const naar = post.flatMap((p) => p.mails.map((x) => x.to[0]))
  assert.equal(naar.length, 230)
  assert.equal(new Set(naar).size, 230)
  assert.ok(!naar.includes('wacht@site.test') && !naar.includes('weg@site.test'))
  assert.deepEqual(post.map((p) => p.mails.length), [100, 100, 30])
  const na = await payload.findByID({ collection: 'nieuwsbrieven', id: doc.id })
  assert.equal(na.status, 'verzonden'); assert.equal(na.aantalVerzonden, 230)
  assert.equal((await v.verstuur(payload, doc.id, 0)).ok, false)
  await assert.rejects(payload.update({ collection: 'nieuwsbrieven', id: doc.id, data: { onderwerp: 'Anders' } }), /al verstuurd/)
  await assert.rejects(payload.delete({ collection: 'nieuwsbrieven', id: doc.id }), /blijft bewaard/)
  // every mail has its own working unsubscribe link, also as a button in Gmail
  const eerste = post[0].mails[0], tweede = post[0].mails[1]
  assert.notEqual(tokenUit(eerste.text), tokenUit(tweede.text))
  assert.match(eerste.headers!['List-Unsubscribe'], /^<https:\/\/site\.test\/nieuwsbrief\/uitschrijven\/direct\?t=[\w.-]+>$/)
  assert.equal(eerste.headers!['List-Unsubscribe-Post'], 'List-Unsubscribe=One-Click')
  assert.equal(await m.schrijfUit(payload, tokenUit(eerste.text)), true)
  assert.equal((await haal(eerste.to[0]))?.status, 'uitgeschreven')
  assert.ok(eerste.html.includes('Punt &#60;een&#62;') && eerste.html.includes('href="https://site.test/reserveren"'))
})

test('versturen: valt de mailserver halverwege uit, dan gaat de rest later zonder dubbele', async () => {
  await leeg(); await lezers(250)
  const doc = await payload.create({ collection: 'nieuwsbrieven', data: { ...brief(), inhoud } as never })
  let stapels = 0
  storing = (p) => { if (p.pad !== '/emails/batch') return null; return ++stapels > 1 ? { status: 422, body: { message: 'stuk' } } : null }
  const r = await v.verstuur(payload, doc.id, 0)
  assert.equal(r.ok, false); assert.match((r as { reden: string }).reden, /100 verstuurd, nog 150 te gaan/)
  assert.equal((await payload.findByID({ collection: 'nieuwsbrieven', id: doc.id })).status, 'bezig')
  storing = null
  assert.deepEqual(await v.verstuur(payload, doc.id, 0), { ok: true, verzonden: 250, mislukt: 0 })
  const naar = post.flatMap((p) => p.mails.map((x) => x.to[0]))
  assert.equal(naar.length, 250); assert.equal(new Set(naar).size, 250)
})

test('versturen: gaat er niets weg, dan blijft het een concept; één fout adres houdt de rest niet tegen', async () => {
  await leeg(); await lezers(3)
  const doc = await payload.create({ collection: 'nieuwsbrieven', data: { ...brief(), inhoud } as never })
  storing = () => ({ status: 403, body: { message: 'domein niet bevestigd' } })
  const r = await v.verstuur(payload, doc.id, 0)
  assert.match((r as { reden: string }).reden, /Er is niets verstuurd.*domein niet bevestigd/)
  assert.equal((await payload.findByID({ collection: 'nieuwsbrieven', id: doc.id })).status, 'concept')
  storing = (p) => { post.push(p); return { status: 200, body: { data: [{}, {}], errors: [{ index: 1, message: 'ongeldig adres' }] } } }
  assert.deepEqual(await v.verstuur(payload, doc.id, 0), { ok: true, verzonden: 2, mislukt: 1 })
})

test('een adres dat stuitert of klaagt krijgt niets meer', async () => {
  await leeg(); await lezers(2)
  await m.markeerOnbereikbaar(payload, 'LEZER0@site.test', false)
  await m.markeerOnbereikbaar(payload, 'lezer1@site.test', true)
  assert.equal((await haal('lezer0@site.test'))?.status, 'onbereikbaar')
  assert.equal((await haal('lezer1@site.test'))?.status, 'uitgeschreven')
  assert.equal(await v.telActief(payload), 0)
})

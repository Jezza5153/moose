import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { test } from 'node:test'
import * as kaarten from '../src/content/kaarten'
import * as s from '../src/content/standaard'
import { vragen } from '../src/content/vragen'
import { KORT, OMLEIDINGEN } from '../src/omleidingen'

const bestanden = (map: string): string[] => readdirSync(map, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? bestanden(join(map, e.name)) : /\.(tsx?|css)$/.test(e.name) ? [join(map, e.name)] : []))

test('titels en omschrijvingen passen in Google en zijn allemaal anders', () => {
  const pag = bestanden('src/app/(site)').map((f) => readFileSync(f, 'utf8')).flatMap((t) => [...t.matchAll(/titel: '([^']+)', omschrijving: '([^']+)'/g)].map((m) => ({ titel: m[1], omschrijving: m[2] })))
  const alle = [...pag, kaarten.lunch.seo, kaarten.diner.seo, kaarten.dranken.seo, s.startpagina.seo, s.verhaal.seo]
  assert.ok(alle.length >= 13)
  for (const { titel, omschrijving } of alle) {
    assert.ok(titel.length <= 60, `${titel.length}: ${titel}`)
    assert.ok(omschrijving.length >= 70 && omschrijving.length <= 158, `${omschrijving.length}: ${omschrijving}`)
  }
  assert.equal(new Set(alle.map((a) => a.titel)).size, alle.length)
})

test('geen gedachtestreepjes, geen Angela, geen TheFork op de site', () => {
  for (const f of [...bestanden('src/content'), ...bestanden('src/site'), ...bestanden('src/app/(site)')]) {
    const t = readFileSync(f, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '')
    assert.ok(!t.includes('—'), `gedachtestreepje in ${f}`)
    assert.ok(!/angela|klarenbeek|thefork/i.test(t), f)
  }
})

test('oude adressen gaan in één stap naar een pagina die bestaat', () => {
  const echt = new Set(['/', '/lunch', '/diner', '/dranken', '/verhaal', '/reserveren', '/agenda', '/nieuws', '/vacatures', '/contact', ...s.nieuws.map((n) => `/nieuws/${n.slug}`)])
  const oud = Object.values(OMLEIDINGEN).flat()
  assert.equal(new Set(oud).size, oud.length)
  for (const naar of [...Object.keys(OMLEIDINGEN), ...Object.values(KORT)]) assert.ok(echt.has(naar), naar)
  for (const o of oud) assert.ok(!echt.has(o), `${o} is nu een echte pagina`)
})

test('elke vraag staat ergens, en de open vragen zijn er nog voor Kim', () => {
  assert.ok(vragen.every((v) => v.op.length && v.vraag.endsWith('?')))
  assert.equal(vragen.filter((v) => !v.antwoord).length, 10)
})
